import { store } from "../main.js";
import { embed } from "../util.js";
import { score } from "../score.js";
import { fetchEditors, fetchList } from "../content.js";

import Spinner from "../components/Spinner.js";
import LevelAuthors from "../components/List/LevelAuthors.js";

const roleIconMap = {
    owner: "crown",
    admin: "user-gear",
    helper: "user-shield",
    dev: "code",
    trial: "user-lock",
};

export default {
    components: { Spinner, LevelAuthors },
    template: `
        <main v-if="loading">
            <Spinner></Spinner>
        </main>
        <main v-else class="page-list">
            <div class="list-container">
                <table class="list" v-if="list">
                    <tr v-for="([level, err], i) in list">
                        <td class="rank">
                            <p v-if="i + 1 <= 150" class="type-label-lg">#{{ i + 1 }}</p>
                            <p v-else class="type-label-lg">Legacy</p>
                        </td>
                        <td class="level" :class="{ 'active': selected == i, 'error': !level }">
                            <button @click="selected = i">
                                <span class="type-label-lg">{{ level?.name || \`Error (\${err}.json)\` }}</span>
                            </button>
                        </td>
                    </tr>
                </table>
            </div>
            <div class="level-container">
                <div class="level" v-if="level">
                    <h1>{{ level.name }}</h1>
                    <LevelAuthors :author="level.author" :creators="level.creators" :verifier="level.verifier"></LevelAuthors>
                    <iframe class="video" id="videoframe" :src="video" frameborder="0"></iframe>
                    <ul class="stats">
                        <li>
                            <div class="type-title-sm">Points when completed</div>
                            <p>{{ score(selected + 1, 100, level.percentToQualify) }}</p>
                        </li>
                        <li>
                            <div class="type-title-sm">ID</div>
                            <p>{{ level.id }}</p>
                        </li>
                        <li>
                            <div class="type-title-sm">Password</div>
                            <p>{{ level.password || 'Free to Copy' }}</p>
                        </li>
                    </ul>
                    <h2>Records</h2>
                    <p v-if="selected + 1 <= 75"><strong>{{ level.percentToQualify }}%</strong> or better to qualify</p>
                    <p v-else-if="selected +1 <= 150"><strong>100%</strong> or better to qualify</p>
                    <p v-else>This level does not accept new records.</p>
                    <table class="records">
                        <tr v-for="record in level.records" class="record">
                            <td class="percent">
                                <p>{{ record.percent }}%</p>
                            </td>
                            <td class="user">
                                <a :href="record.link" target="_blank" class="type-label-lg">{{ record.user }}</a>
                            </td>
                            <td class="mobile">
                                <img v-if="record.mobile" :src="\`/assets/phone-landscape\${store.dark ? '-dark' : ''}.svg\`" alt="Mobile">
                            </td>
                            <td class="hz">
                                <p>{{ record.hz }}Hz</p>
                            </td>
                        </tr>
                    </table>
                </div>
                <div v-else class="level" style="height: 100%; justify-content: center; align-items: center;">
                    <p>(ノಠ益ಠ)ノ彡┻━┻</p>
                </div>
            </div>
            <div class="meta-container">
                <div class="meta">
                    <div class="errors" v-show="errors.length > 0">
                        <p class="error" v-for="error of errors">{{ error }}</p>
                    </div>
                    <div class="og">
                        <p class="type-label-md">Website layout made by <a href="https://tsl.pages.dev/" target="_blank">TheShittyList</a></p>
                    </div>
                    <template v-if="editors">
                        <h3>List Editors</h3>
                        <ol class="editors">
                            <li v-for="editor in editors">
                                <img :src="\`/assets/\${roleIconMap[editor.role]}\${store.dark ? '-dark' : ''}.svg\`" :alt="editor.role">
                                <a v-if="editor.link" class="type-label-lg link" target="_blank" :href="editor.link">{{ editor.name }}</a>
                                <p v-else>{{ editor.name }}</p>
                            </li>
                        </ol>
                    </template>
                    <h2>Submission Requirements</h2>
                    <p>Achieved the record without using hacks</p>
<p>Achieved the record on the level that is listed on the site - please check the level ID before you submit a record</p>
<p>Have either audio of your clicks or recording of your clicks from another device with both the screen and the input device viewable. Edited audio only does not count</p>
<p>The recording must have a previous attempt and entire death animation shown before the completion, unless the completion is on the first attempt. Everyplay records are exempt from this</p>
<p>The recording must also show the player hit the endwall and the "level completed!" popup, or the completion will be invalidated.</p>
<p>You must have a cheat indicator at all times, even on the end-screen.</p>
<p>Do not use secret routes or bug routes. Your record WILL be denied.</p>
<p>Do not use easy modes, only a record of the unmodified level qualifies. That means NO copying levels for yourself (even if you need to add startposes, it will not count if you beat it from 0 on your own version if the version isn't approved by the list moderators).</p>
<p>Once a level falls onto the Legacy List, we stop accepting records for it, the only ones we do is the ones posted while the level was still on the main/extended list.</p>
<p>Your video must have enough fps and quality to be accepted (Preferrabbly no less than 30fps and 480p)</p>
<p>You must have a cheat indicator at all times, including the end-screen</p>
<h2>Verification Submission Requirements</h2>
<p>You must follow all the rules in RECORD SUBMISSIONS</p>
<p>NO PLATFORMERS ALLOWED</p>
<p>The level you uploaded has to be the version you verified, and you need to provide the right id</p>
<p>Don't update your level after you submit it, if you do then your level will be taken off the list and the moderators will review the change, if it doesn't change the gameplay and doesn't change a lot of the decoration, then it may be brought back</p>
<p>If there's any signs of an Auto-Deco mod, or layout generator, the level will be denied</p>
<p>No putting secret ways or skips to make the level easier</p>
<p>The level must be newly made (after the list's release) FOR THE LIST! submitting levels that are/were on other lists wont get accepted</p>
<p>The level CAN take inspiration from other levels, however don't blatanly copy deco or gameplay from somewhere else, even if you change it a bit</p>
<p>Make sure to submit levels easier/on the same difficulty as insane demon (1. the difficulty of getting 100%, not the difficulty of the gameplay, 2. the difficulty ceiling will raise over time)</p>
<p>Your level must be shorter than 2min and longer than 10s (not counting start or end screens)</p>
<p>Your levels have to be appropriate (No NSFW, gore, etc.)</p>
<p>Don't make LDMs that change the gameplay or visually nerf/buff the level a lot. Yes it can visually nerf, as it probably will, but not to an extent like making a whole layout as your LDM</p>
<p>The level will be checked by mods and judged on enjoyment and all the rules above. Have fun!</p>

                </div>
            </div>
        </main>
    `,
    data: () => ({
        list: [],
        editors: [],
        loading: true,
        selected: 0,
        errors: [],
        roleIconMap,
        store
    }),
    computed: {
        level() {
            return this.list[this.selected][0];
        },
        video() {
            if (!this.level.showcase) {
                return embed(this.level.verification);
            }

            return embed(
                this.toggledShowcase
                    ? this.level.showcase
                    : this.level.verification
            );
        },
    },
    async mounted() {
        // Hide loading spinner
        this.list = await fetchList();
        this.editors = await fetchEditors();

        // Error handling
        if (!this.list) {
            this.errors = [
                "Failed to load list. Retry in a few minutes or notify list staff.",
            ];
        } else {
            this.errors.push(
                ...this.list
                    .filter(([_, err]) => err)
                    .map(([_, err]) => {
                        return `Failed to load level. (${err}.json)`;
                    })
            );
            if (!this.editors) {
                this.errors.push("Failed to load list editors.");
            }
        }

        this.loading = false;
    },
    methods: {
        embed,
        score,
    },
};
