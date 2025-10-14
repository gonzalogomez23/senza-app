export async function grabVideoFrame(fileOrUrl: File | string, atSeconds = 1): Promise<Blob> {
	return new Promise((resolve, reject) => {
		const video = document.createElement("video");
		video.crossOrigin = "anonymous";
		video.preload = "metadata";
		video.muted = true;

		if (typeof fileOrUrl === "string") {
			video.src = fileOrUrl;
		} else {
			video.src = URL.createObjectURL(fileOrUrl);
		}

		video.onloadeddata = () => {
			video.currentTime = Math.min(
				Math.max(0.1, atSeconds),
				Math.max(0.1, (video.duration || 1) - 0.1),
			);
		};

		video.onseeked = () => {
			const canvas = document.createElement("canvas");
			canvas.width = Math.min(1280, video.videoWidth || 640);
			canvas.height = Math.round(canvas.width * (video.videoHeight / (video.videoWidth || 1)));
			const ctx = canvas.getContext("2d");
			if (!ctx) return reject(new Error("No canvas ctx"));
			ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
			canvas.toBlob(
				(blob) => {
					if (!blob) reject(new Error("Failed to make thumbnail"));
					else resolve(blob);
				},
				"image/jpeg",
				0.8,
			);
		};

		video.onerror = (_e) => reject(new Error("Video load error"));
	});
}
