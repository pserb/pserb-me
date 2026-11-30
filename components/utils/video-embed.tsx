"use client";

import { useEffect, useRef, useState } from "react";

// A product clip in a page's body: muted, looping, playing only while it's on
// screen (so a page of clips doesn't decode them all at once). With reduced
// motion it waits for the play button instead. Browsers that can't play the
// main file (HEVC outside Apple, Edge and recent Chrome) get the fallback.
export function VideoEmbed({
	src,
	type,
	fallbackSrc,
	poster,
	width,
	height,
	label,
}: {
	src: string;
	type: string;
	fallbackSrc?: string;
	poster?: string;
	width?: number;
	height?: number;
	label?: string;
}) {
	const ref = useRef<HTMLVideoElement>(null);
	const [reduced, setReduced] = useState(false);

	useEffect(() => {
		const query = window.matchMedia("(prefers-reduced-motion: reduce)");
		const update = () => setReduced(query.matches);
		update();
		query.addEventListener("change", update);
		return () => query.removeEventListener("change", update);
	}, []);

	useEffect(() => {
		const video = ref.current;
		if (!video || reduced) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) video.play().catch(() => {});
				else video.pause();
			},
			{ threshold: 0.2 },
		);
		observer.observe(video);
		return () => observer.disconnect();
	}, [reduced]);

	return (
		<video
			ref={ref}
			className="mx-auto my-6 block h-auto w-full rounded border border-border bg-muted shadow-sm"
			style={width && height ? { aspectRatio: `${width} / ${height}` } : undefined}
			poster={poster}
			aria-label={label}
			muted
			loop
			playsInline
			preload="metadata"
			controls={reduced}
		>
			<source src={src} type={type} />
			{fallbackSrc && <source src={fallbackSrc} type="video/mp4" />}
		</video>
	);
}
