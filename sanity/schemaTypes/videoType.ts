import { PlayIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

// A looping, muted video in a page's body (product clips, screen recordings).
// `file` is the primary encode; `fallback` is played by browsers that can't
// play it (for example an H.264 copy of an HEVC file).
export const videoType = defineType({
	name: "video",
	title: "Video",
	type: "object",
	icon: PlayIcon,
	fields: [
		defineField({
			name: "file",
			title: "Video",
			type: "file",
			options: { accept: "video/mp4" },
			validation: (rule) => rule.required(),
		}),
		defineField({
			name: "codec",
			title: "Video codec",
			description: "What the main file is encoded with, so browsers that can't play it use the fallback.",
			type: "string",
			options: {
				list: [
					{ title: "HEVC (H.265)", value: "hevc" },
					{ title: "H.264", value: "h264" },
				],
				layout: "radio",
			},
			initialValue: "hevc",
		}),
		defineField({
			name: "fallback",
			title: "Fallback video (H.264)",
			type: "file",
			options: { accept: "video/mp4" },
		}),
		defineField({
			name: "poster",
			description: "Shown before the video plays (about 1800 px wide); its size sets the video's shape.",
			type: "image",
		}),
		defineField({
			name: "posterOriginal",
			title: "Untouched poster",
			description: "The same poster as a file, served exactly as uploaded so a Display P3 poster keeps its colours (the image CDN converts to sRGB).",
			type: "file",
			options: { accept: "image/jpeg,image/png,image/webp,image/avif" },
		}),
		defineField({
			name: "alt",
			title: "Description",
			description: "What the video shows, for screen readers.",
			type: "string",
		}),
	],
	preview: {
		select: { title: "alt", media: "poster" },
		prepare: ({ title, media }) => ({ title: title || "Video", media }),
	},
});
