import { dataset, projectId } from "@/sanity/env";

// Asset references carry the asset's name, size and extension
// ("image-<id>-3600x2340-jpg", "file-<id>-mp4"), so URLs and dimensions can be
// worked out without fetching the asset documents.

export function imageDimensions(ref: string | undefined) {
	const match = ref?.match(/-(\d+)x(\d+)-[a-z0-9]+$/i);
	return match ? { width: Number(match[1]), height: Number(match[2]) } : undefined;
}

// The image at its uploaded size, with no transformation. (The image CDN still
// converts it to sRGB; serve a file asset to keep Display P3.)
export function originalImageUrl(ref: string | undefined) {
	const match = ref?.match(/^image-([a-zA-Z0-9]+)-(\d+x\d+)-([a-z0-9]+)$/);
	return match ? `https://cdn.sanity.io/images/${projectId}/${dataset}/${match[1]}-${match[2]}.${match[3]}` : undefined;
}

export function fileUrl(ref: string | undefined) {
	const match = ref?.match(/^file-([a-zA-Z0-9]+)-([a-z0-9]+)$/);
	return match ? `https://cdn.sanity.io/files/${projectId}/${dataset}/${match[1]}.${match[2]}` : undefined;
}
