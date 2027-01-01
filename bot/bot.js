require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { rateLimit } = require("express-rate-limit");

const {
    Client,
    GatewayIntentBits,
    EmbedBuilder
} = require("discord.js");

const app = express();

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});

app.use(cors({
    origin: process.env.WEBSITE_ORIGIN
}));

app.use(express.json({ limit: "10kb" }));

const submissionLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 3,
    standardHeaders: "draft-8",
    legacyHeaders: false
});

client.once("clientReady", () => {
    console.log(`Bot online as ${client.user.tag}`);
});

app.post("/submit-record", submissionLimiter, async (req, res) => {

    try {
        const {
            player,
            level,
            percent,
            video,
            raw,
            notes
        } = req.body || {};

        const validText = (value, max) =>
            typeof value === "string" &&
            value.trim().length > 0 &&
            value.length <= max;

        const validUrl = (value) => {
            try {
                const url = new URL(value);
                return ["https:", "http:"].includes(url.protocol);
            } catch {
                return false;
            }
        };

        if (
            !validText(player, 50) ||
            !validText(level, 100) ||
            !Number.isInteger(percent) ||
            percent < 1 ||
            percent > 100 ||
            !validText(video, 500) ||
            !validUrl(video) ||
            (raw && (!validText(raw, 500) || !validUrl(raw))) ||
            (notes && (
                typeof notes !== "string" ||
                notes.length > 1000
            ))
        ) {
            return res.status(400).json({
                error: "Invalid submission information."
            });
        }

        const clean = (value) =>
            String(value || "Not provided")
                .replace(/@/g, "@\u200b");

        const channel = await client.channels.fetch(
            process.env.SUBMISSION_CHANNEL_ID
        );

        if (!channel || !channel.isSendable()) {
            throw new Error("Submission channel unavailable");
        }

        const embed = new EmbedBuilder()
            .setTitle("New EDGLL Record Submission")
            .setColor(0x0066ff)
            .addFields(
                {
                    name: "Player",
                    value: clean(player)
                },
                {
                    name: "Level",
                    value: clean(level)
                },
                {
                    name: "Percentage",
                    value: `${percent}%`
                },
                {
                    name: "Video Evidence",
                    value: clean(video)
                },
                {
                    name: "Raw Footage",
                    value: clean(raw)
                },
                {
                    name: "Additional Notes",
                    value: clean(notes)
                },
                {
                    name: "Status",
                    value: "Pending Review"
                }
            )
            .setTimestamp();

        await channel.send({
            embeds: [embed],
            allowedMentions: { parse: [] }
        });

        res.status(201).json({
            success: true,
            message: "Record submitted successfully!"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Unable to submit record."
        });
    }
});

client.login(process.env.DISCORD_TOKEN);

app.listen(process.env.PORT || 3000, () => {
    console.log("Submission server running.");
});

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { rateLimit } = require("express-rate-limit");

const {
    Client,
    GatewayIntentBits,
    EmbedBuilder
} = require("discord.js");

const app = express();

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});

app.use(cors({
    origin: process.env.WEBSITE_ORIGIN
}));

app.use(express.json({ limit: "10kb" }));

const submissionLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 3,
    standardHeaders: "draft-8",
    legacyHeaders: false
});

client.once("clientReady", () => {
    console.log(`Bot online as ${client.user.tag}`);
});

app.post("/submit-verification", submissionLimiter, async (req, res) => {

    try {
        const {
            player,
            creators,
            levelid,
            video,
            raw,
            notes
        } = req.body || {};

        const validText = (value, max) =>
            typeof value === "string" &&
            value.trim().length > 0 &&
            value.length <= max;

        const validUrl = (value) => {
            try {
                const url = new URL(value);
                return ["https:", "http:"].includes(url.protocol);
            } catch {
                return false;
            }
        };

        if (
            !validText(player, 50) ||
            !validText(creators, 50) ||
            !validNumber(levelid, 100) ||
            !validText(video, 500) ||
            !validUrl(video) ||
            (raw && (!validText(raw, 500) || !validUrl(raw))) ||
            (notes && (
                typeof notes !== "string" ||
                notes.length > 1000
            ))
        ) {
            return res.status(400).json({
                error: "Invalid submission information."
            });
        }

        const clean = (value) =>
            String(value || "Not provided")
                .replace(/@/g, "@\u200b");

        const channel = await client.channels.fetch(
            process.env.SUBMISSION_CHANNEL_ID
        );

        if (!channel || !channel.isSendable()) {
            throw new Error("Submission channel unavailable");
        }

        const embed = new EmbedBuilder()
            .setTitle("New EDGLL Verification Submission")
            .setColor(0x0066ff)
            .addFields(
                {
                    name: "Player",
                    value: clean(player)
                },
                {
                    name: "Creators",
                    value: clean(creators)
                },
                {
                    name: "ID",
                    value: clean(levelid)
                },
                {
                    name: "Video Evidence",
                    value: clean(video)
                },
                {
                    name: "Raw Footage",
                    value: clean(raw)
                },
                {
                    name: "Additional Notes",
                    value: clean(notes)
                },
                {
                    name: "Status",
                    value: "Pending Review"
                }
            )
            .setTimestamp();

        await channel.send({
            embeds: [embed],
            allowedMentions: { parse: [] }
        });

        res.status(201).json({
            success: true,
            message: "Record submitted successfully!"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Unable to submit record."
        });
    }
});

client.login(process.env.DISCORD_TOKEN);

app.listen(process.env.PORT || 3000, () => {
    console.log("Submission server running.");
});
