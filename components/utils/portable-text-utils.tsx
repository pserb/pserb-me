import { PortableTextReactComponents } from "next-sanity";
import CodeBlock from "./CodeBlock";
import { AsciiAnimation } from "./ascii-animation";
import { client } from "@/sanity/lib/client";
import imageUrlBuilder from "@sanity/image-url";
import Link from "next/link";
import { isSanityGif, stripUrlQuery } from "./sanity-image-utils";
import { fileUrl, imageDimensions, originalImageUrl } from "./sanity-asset-utils";
import { VideoEmbed } from "./video-embed";

const builder = imageUrlBuilder(client);

export const portableTextComponents: Partial<PortableTextReactComponents> = {
	types: {
		code: ({ value }: any) => {
			return <CodeBlock value={value} />;
		},
		asciiAnimationEmbed: ({ value }: any) => {
			return (
				<div className="my-6">
					<AsciiAnimation
						animation={value?.animation}
						size={value?.size}
						responsive
						showControls
					/>
				</div>
			);
		},
		image: ({ value }: any) => {
			if (value?.fullResolution && !isSanityGif(value)) return <FullResolutionImage value={value} />;
			const rawUrl = isSanityGif(value)
				? builder.image(value).url()
				: builder.image(value).height(1000).url();
			const imageUrl = isSanityGif(value) ? stripUrlQuery(rawUrl) : rawUrl;
			return (
				<img
					className="mx-auto my-6 rounded border border-border shadow-sm"
					src={imageUrl}
					alt={value.alt}
				/>
			);
		},
		video: ({ value }: any) => {
			const src = fileUrl(value?.file?.asset?._ref);
			if (!src) return null;
			const size = imageDimensions(value?.poster?.asset?._ref);
			return (
				<VideoEmbed
					src={src}
					type={value?.codec === "h264" ? "video/mp4" : 'video/mp4; codecs="hvc1"'}
					fallbackSrc={fileUrl(value?.fallback?.asset?._ref)}
					poster={fileUrl(value?.posterOriginal?.asset?._ref) ?? originalImageUrl(value?.poster?.asset?._ref)}
					width={size?.width}
					height={size?.height}
					label={value?.alt}
				/>
			);
		},
	},
	block: {
		normal: ({ children }) => <p className="mb-4 leading-relaxed">{children}</p>,
		h1: ({ children }) => <h1 className="text-2xl font-bold tracking-tight mt-8 mb-4">{children}</h1>,
		h2: ({ children }) => <h2 className="text-xl font-semibold tracking-tight mt-6 mb-3">{children}</h2>,
		h3: ({ children }) => <h3 className="text-lg font-semibold mt-5 mb-2">{children}</h3>,
		h4: ({ children }) => <h4 className="text-base font-semibold mt-4 mb-2">{children}</h4>,
		figcaption: ({ children }) => <p className="-mt-3 mb-6 text-center text-sm text-muted-foreground">{children}</p>,
		blockquote: ({ children }) => (
			<blockquote className="border-l-2 border-border pl-4 my-4 italic text-muted-foreground">
				{children}
			</blockquote>
		),
	},
	list: {
		bullet: ({ children }) => <ul className="my-4 ml-4 list-disc list-outside space-y-1">{children}</ul>,
		number: ({ children }) => <ol className="my-4 ml-4 list-decimal list-outside space-y-1">{children}</ol>,
	},
	listItem: {
		bullet: ({ children }) => <li className="leading-relaxed">{children}</li>,
		number: ({ children }) => <li className="leading-relaxed">{children}</li>,
	},
	marks: {
		strong: ({ children }: { children: React.ReactNode }) => <strong className="font-semibold">{children}</strong>,
		em: ({ children }: { children: React.ReactNode }) => <em>{children}</em>,
		code: ({ children }: { children: React.ReactNode }) => (
			<code className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-sm">
				{children}
			</code>
		),
		link: ({ children, value }) => {
			const rel = !value.href.startsWith("/") ? "noreferrer noopener" : undefined;
			return (
				<Link 
					href={value.href} 
					rel={rel} 
					className="text-accent underline underline-offset-2 hover:text-accent/80 transition-colors"
				>
					{children}
				</Link>
			);
		},
	},
};

// Screenshots and product shots at full size (about 4000 px wide, so they stay
// sharp zoomed in); a click opens the image on its own. The image CDN converts
// everything it serves to sRGB, so a Display P3 shot comes from its untouched
// file copy when there is one.
function FullResolutionImage({ value }: { value: any }) {
	const ref = value?.asset?._ref;
	const src = fileUrl(value?.original?.asset?._ref) ?? originalImageUrl(ref);
	if (!src) return null;
	const size = imageDimensions(ref);
	// a set Width caps how wide it shows (a small, tall detail shouldn't fill the column)
	const maxWidth = typeof value?.width === "number" && value.width > 0 ? value.width : undefined;
	return (
		<a href={src} target="_blank" rel="noreferrer" className="mx-auto my-6 block" style={maxWidth ? { maxWidth } : undefined} title="Open at full resolution">
			<img
				className="block h-auto w-full rounded border border-border shadow-sm"
				src={src}
				width={size?.width}
				height={size?.height}
				alt={value.alt ?? ""}
				loading="lazy"
				decoding="async"
			/>
		</a>
	);
}
