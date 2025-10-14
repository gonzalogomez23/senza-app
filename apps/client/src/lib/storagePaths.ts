import { v4 as uuid } from "uuid";

export const menuImagePath = (uid: string) => `menus/${uid}/image.jpg`;
export const photoPath = (uid: string) => `users/${uid}/photo.jpg`;
export const videoPath = (uid: string) => `users/${uid}/videos/${uuid()}.mp4`;
export const thumbPath = (uid: string, videoKey: string) => {
	const base =
		videoKey
			.split("/")
			.pop()
			?.replace(/\.[^.]+$/, "") ?? uuid();
	return `users/${uid}/thumbs/${base}.jpg`;
};
