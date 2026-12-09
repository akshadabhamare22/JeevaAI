export const LIVE_TRANSCRIPT_TOPIC = "jeeva.events";

const partialTypes = new Set([
    "user_partial",
    "assistant_partial",
]);

const finalTypes = new Set([
    "user_final",
    "assistant_done",
    "interrupted",
]);

export function decodeTranscriptEvent(payload) {
    try {
        const event = JSON.parse(
            new TextDecoder("utf-8").decode(payload)
        );

        if (!event ||
            event.v !== 1 ||
            !Number.isSafeInteger(event.seq)
        ) {
            return null;
        }

        if (!partialTypes.has(event.type) &&
            !finalTypes.has(event.type) &&
            event.type !== "session_ended"
        ) {
            return null;
        }

        return event;
    } catch {
        return null;
    }
}

export function createLiveTranscript() {
    let rows = [];
    let ended = false;
    let serial = 0;

    const lastSeq = new Map();
    const finalized = new Set();
    const cleared = new Set();

    const snapshot = () =>
        rows.map(row => ({...row }));

    const normalizeRole = (role) => {
        const value = String(role || "").toLowerCase();

        if (["agent", "assistant", "ai", "bot"].includes(value)) {
            return "assistant";
        }

        if (["user", "caller", "human", "you"].includes(value)) {
            return "user";
        }

        return value;
    };

    function end() {
        ended = true;

        rows = rows.flatMap(row => {
            if (row.is_final) return [row];

            if (row.recoveredText != null) {
                return [{
                    ...row,
                    text: row.recoveredText,
                    is_final: true,
                }];
            }

            return [];
        });

        return snapshot();
    }

    function receive(event) {
        if (ended || !event) return snapshot();

        if (event.type === "session_ended") {
            return end();
        }

        let id = event.message_id;

        if (!id && event.type === "interrupted") {
            const pending = rows.filter(
                row =>
                row.role === "assistant" &&
                !row.is_final &&
                row.message_id
            );

            if (pending.length === 1) {
                id = pending[0].message_id;
            }
        }

        if (!id) return snapshot();

        const previousSeq = lastSeq.has(id) ?
            lastSeq.get(id) :
            -1;

        if (event.seq <= previousSeq) {
            return snapshot();
        }

        if (finalized.has(id)) {
            return snapshot();
        }

        lastSeq.set(id, event.seq);

        let index = rows.findIndex(
            row => row.message_id === id
        );

        let previous = rows[index];

        if (previous && previous.is_final) {
            return snapshot();
        }

        if (event.cleared === true) {
            rows = rows.filter(
                row => row.message_id !== id
            );

            cleared.add(id);

            return snapshot();
        }

        cleared.delete(id);

        const isFinal =
            finalTypes.has(event.type) ||
            event.is_final === true;

        const role = event.type.startsWith("user_") ?
            "user" :
            "assistant";

        const text =
            typeof event.text === "string" ?
            event.text :
            previous ?
            previous.text || "" :
            "";

        // Match a completed message recovered by polling.
        if (index === -1 && text.trim()) {
            index = rows.findIndex(
                row =>
                !row.message_id &&
                row.role === role &&
                row.is_final &&
                (
                    row.text.trim() === text.trim() ||
                    (!isFinal &&
                        row.text.trim().startsWith(text.trim())
                    )
                )
            );

            previous = rows[index];

            if (previous) {
                rows[index] = {
                    ...previous,
                    message_id: id,
                    seq: event.seq,
                };

                finalized.add(id);

                return snapshot();
            }
        }

        if (!previous && isFinal && !text.trim()) {
            finalized.add(id);
            return snapshot();
        }

        const updatedMessage = {
            ...(previous || {}),
            key: previous && previous.key ?
                previous.key :
                `message-${++serial}`,
            message_id: id,
            role,
            text: isFinal && !text.trim() ?
                previous && previous.text ?
                previous.text :
                "" :
                text,
            seq: event.seq,
            is_final: isFinal,
            interrupted: event.type === "interrupted",
        };

        if (index === -1) {
            rows.push(updatedMessage);
        } else {
            rows[index] = updatedMessage;
        }

        if (isFinal) {
            finalized.add(id);
        }

        return snapshot();
    }

    function recover(transcript) {
        if (ended || !Array.isArray(transcript)) {
            return snapshot();
        }

        let cursor = 0;

        transcript.forEach((item, pollIndex) => {
            if (
                item.is_final === false ||
                item.cleared === true
            ) {
                return;
            }

            const id = item.message_id || null;

            if (id && cleared.has(id)) return;

            const role = normalizeRole(item.role);

            const text =
                item.content != null ?
                item.content :
                item.text != null ?
                item.text :
                item.message != null ?
                item.message :
                "";

            if (
                typeof text !== "string" ||
                !text.trim()
            ) {
                return;
            }

            let index = id ?
                rows.findIndex(row => row.message_id === id) :
                -1;

            if (index === -1) {
                index = rows.findIndex(
                    row =>
                    row.pollIndex === pollIndex &&
                    (!id ||
                        !row.message_id ||
                        row.message_id === id
                    )
                );
            }

            if (index === -1) {
                index = rows.findIndex(
                    (row, i) =>
                    i >= cursor &&
                    row.pollIndex == null &&
                    row.role === role &&
                    (!id ||
                        !row.message_id ||
                        row.message_id === id
                    ) &&
                    (
                        row.text.trim() === text.trim() ||
                        (!row.is_final &&
                            text.trim().startsWith(row.text.trim())
                        )
                    )
                );
            }

            if (index === -1) {
                index = Math.min(cursor, rows.length);

                rows.splice(index, 0, {
                    key: `message-${++serial}`,
                    message_id: id,
                    role,
                    text,
                    is_final: true,
                    pollIndex,
                    interrupted: item.interrupted === true,
                });

                if (id) {
                    finalized.add(id);
                }
            } else {
                const row = rows[index];

                rows[index] = {
                    ...row,
                    message_id: row.message_id || id,
                    pollIndex,
                    ...(!row.is_final ?
                        { recoveredText: text } :
                        {}),
                };
            }

            cursor = Math.max(cursor, index + 1);
        });

        return snapshot();
    }

    return {
        receive,
        recover,
        end,
        snapshot,
    };
}