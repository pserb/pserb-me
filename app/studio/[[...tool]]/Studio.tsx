"use client";

import dynamic from "next/dynamic";

const StudioApp = dynamic(() => import("./StudioApp"), {
	ssr: false,
	loading: () => (
		<div
			style={{
				height: "100vh",
				maxHeight: "100dvh",
				background: "#101112",
			}}
		/>
	),
});

export default function Studio() {
	return <StudioApp />;
}
