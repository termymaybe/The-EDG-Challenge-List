import { fetchList } from "../content.js";

export default {
    template: `
        <main class="page-submit">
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
        submitRecord() {
            const record = {
                player: this.player,
                level: this.selectedLevel,
                percent: this.percent,
                video: this.video,
                raw: this.raw,
                notes: this.notes
            };

            console.log("Record submission:", record);

            this.message =
                "Form validated. Submission backend not connected yet.";
        }
    }
};
