import { fetchList } from "../content.js";

export default {
    template: `
        <main class="page-submit">
            <div class="rules-container">
            <h1>Rules</h1>
                <p>IF YOU HAVE ANY QUESTIONS DM @(ADMIN) termymaybe ON DISCORD <br>
                Achieved the record without using hacks <br>
</p>
                </div>
            <div class="submit-container">
                <h1>Submit a Record</h1>
                <p>Submit your Geometry Dash record for review.</p>

                <form @submit.prevent="submitRecord">

                    <label for="player">Player Name</label>
                    <input
                        id="player"
                        v-model.trim="player"
                        type="text"
                        required
                    >

                    <label for="level">Level</label>
                    <select id="level" v-model="selectedLevel" required>
                        <option value="">Select a level</option>
                        <option
                            v-for="level in levels"
                            :key="level.id"
                            :value="level.id"
                        >
                            {{ level.name }}
                        </option>
                    </select>

                    <label for="percent">Record Percentage</label>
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

                    <button type="submit">Submit Record</button>

                    <p role="status">{{ message }}</p>
                </form>
            </div>
        </main>
    `,

    data() {
        return {
            player: "",
            selectedLevel: "",
            percent: 100,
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
    async submitRecord() {

        const record = {
            player: this.player,
            level: String(this.selectedLevel),
            percent: Number(this.percent),
            video: this.video,
            raw: this.raw,
            notes: this.notes
        };

        this.message = "Submitting record...";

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
            this.selectedLevel = "";
            this.percent = 100;
            this.video = "";
            this.raw = "";
            this.notes = "";

        } catch (error) {
            this.message = error.message;
        }
    }
}
  
};
