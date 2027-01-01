import { fetchList } from "../content.js";

export default {
    template: `
        <main class="page-submit">
                </div>
            <div class="submit-container">
                <h1>Submit a Verification</h1>
                <p>Submit your Geometry Dash level for review.</p>

                <form @submit.prevent="submitverification">

                    <label for="player">Player Name</label>
                    <input
                        id="player"
                        v-model.trim="player"
                        type="text"
                        required
                    >

                    <label for="creators">Creators</label>
                    <input
                        id="creators"
                        v-model.trim="creators"
                        type="text"
                        required
                    >

                    <label for="levelid">Level ID</label>
                    <input
                        id="percent"
                        v-model.number="percent"
                        type="number"
                        min="1"
                        max="100"
                        required
                    >

                    <label for="video">Video Evidence</label>
                    <input
                        id="video"
                        v-model.trim="video"
                        type="url"
                        required
                    >

                    <label for="raw">Raw Footage (Optional)</label>
                    <input
                        id="raw"
                        v-model.trim="raw"
                        type="url"
                    >

                    <label for="notes">Additional Notes</label>
                    <textarea
                        id="notes"
                        v-model.trim="notes"
                    ></textarea>

                    <button type="submitverification">Submit Verification</button>

                    <p role="status">{{ message }}</p>
                </form>
            </div>
        </main>
    `,

    data() {
        return {
            player: "",
            creators: "",
            levelid: "",
            video: "",
            raw: "",
            notes: "",
            levels: [],
            message: ""
        };
    },

    async mounted() {
        try {
            const list = await fetchList();

            this.levels = (list || [])
                .slice(0, 150)
                .filter(([level]) => level)
                .map(([level]) => ({
                    id: level.id,
                    name: level.name
                }));
        } catch (error) {
            this.message = "Unable to load levels.";
        }
    },
    methods: {
    async submitverification() {

        const record = {
            player: this.player,
            creators: this.creators,
            levelid: Number(this.percent),
            video: this.video,
            raw: this.raw,
            notes: this.notes
        };

        this.message = "Submitting verification...";

        try {
            const response = await fetch(
    "https://congenial-bassoon-jrp5xp54r795fj59g-3000.app.github.dev/submit-record",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(record)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.error || "Submission failed."
                );
            }

            this.message = "Record submitted successfully!";

            this.player = "";
            this.creators = "";
            this.levelid = 100;
            this.video = "";
            this.raw = "";
            this.notes = "";

        } catch (error) {
            this.message = error.message;
        }
    }
}
    
};
