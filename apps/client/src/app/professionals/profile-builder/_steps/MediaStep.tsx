"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Label } from "@ui/components";
import { ArrowRight, Upload, Video, Image as ImageIcon, FileText } from "lucide-react";

import { supabase } from "@client/lib/supabase/client";
import { photoPath, thumbPath, videoPath } from "@client/lib/storagePaths";
import { uploadImage, uploadThumb, uploadVideo } from "@client/lib/upload";
import { grabVideoFrame } from "@client/lib/videoThumb";
import { useToast } from "@client/components/ToastProvider";
import { normalizeApiError } from "@client/lib/apiError";
import { nextStep, toStepNumber } from "../_utils/steps";

type Props = {
	accessToken: string;
	profile: any;
};

export default function MediaStep({ accessToken, profile }: Props) {
	const router = useRouter();
	const params = useSearchParams();
	const step = toStepNumber(params.get("step"));
	
	const [uid, setUid] = useState<string | null>(null);
	const [photoFile, setPhotoFile] = useState<File | null>(null);
	const [photoPreview, setPhotoPreview] = useState<string | null>(null);
	const [savingPhoto, setSavingPhoto] = useState(false);
	
	const [videoFile, setVideoFile] = useState<File | null>(null);
	const [videoPreviewUrl, setVideoPreviewUrl] = useState<string | null>(null);
	const [savingVideo, setSavingVideo] = useState(false);

	const [generalError, setGeneralError] = useState<string | null>(null);

	const { show } = useToast();

	useEffect(() => {
		let mounted = true;
		
		// Function to get and set the uid
		const setUidFromSession = async () => {
			if (!mounted) return;
			const { data, error } = await supabase.auth.getSession();
			if (!mounted) return;
			if (error) {
				console.error("Error getting session:", error);
				return;
			}
			if (data.session?.user?.id) {
				setUid(data.session.user.id);
			}
		};
		
		// Get immediately
		setUidFromSession();
		
		// Listen to authentication state changes
		const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
			if (!mounted) return;
			if (session?.user?.id) {
				setUid(session.user.id);
			}
		});
		
		return () => {
			mounted = false;
			subscription.unsubscribe();
		};
	}, []);

	const onPickPhoto = useCallback((file?: File | null) => {
		setGeneralError(null);
		if (!file) {
			setPhotoFile(null);
			setPhotoPreview(null);
			return;
		}
		if (!file.type.startsWith("image/")) {
			setGeneralError("Por favor selecciona un archivo de imagen");
			return;
		}
		if (file.size > 10 * 1024 * 1024) {
			setGeneralError("La imagen es demasiado grande (máx. 10MB)");
			return;
		}
		setPhotoFile(file);
		setPhotoPreview(URL.createObjectURL(file));
	}, []);

	const onPickVideo = useCallback((file?: File | null) => {
		setGeneralError(null);
		if (!file) {
			setVideoFile(null);
			setVideoPreviewUrl(null);
			return;
		}
		if (!file.type.startsWith("video/")) {
			setGeneralError("Por favor selecciona un archivo de video");
			return;
		}
		if (file.size > 200 * 1024 * 1024) {
			setGeneralError("El video es demasiado grande (máx. 200MB)");
			return;
		}
		setVideoFile(file);
		setVideoPreviewUrl(URL.createObjectURL(file));
	}, []);

	const handleContinue = useCallback(async () => {
		setGeneralError(null);
		
		// Validate that photo and video are selected
		if (!photoFile) {
			setGeneralError("Por favor, selecciona una foto de perfil antes de continuar.");
			return;
		}
		if (!videoFile) {
			setGeneralError("Por favor, selecciona un video de presentación antes de continuar.");
			return;
		}
		
		// Make sure we have the uid before continuing
		let currentUid = uid;
		if (!currentUid) {
			try {
				// Try to get from session first
				const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
				if (!sessionError && sessionData.session?.user?.id) {
					currentUid = sessionData.session.user.id;
					setUid(currentUid);
				} else {
					// If no session, try getUser
					const { data, error } = await supabase.auth.getUser();
					if (error) {
						console.error("Error getting user:", error);
						setGeneralError(`Error de autenticación: ${error.message}. Por favor, recarga la página.`);
						return;
					}
					currentUid = data.user?.id ?? null;
					if (!currentUid) {
						setGeneralError("Error de autenticación. No se pudo obtener el ID de usuario. Por favor, recarga la página.");
						return;
					}
					setUid(currentUid);
				}
			} catch (e: any) {
				console.error("Exception getting user:", e);
				setGeneralError(`Error de autenticación: ${e?.message || "Error desconocido"}. Por favor, recarga la página.`);
				return;
			}
		}
		
		// Save photo
		setSavingPhoto(true);
		try {
			const path = photoPath(currentUid);
			await uploadImage(photoFile, path);

			const apiBase = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001") + "/api";
			const res = await fetch(`${apiBase}/professionals/profile`, {
				method: "PATCH",
				headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
				body: JSON.stringify({ photoUrl: `storage://dev-assets/${path}` }),
			});
			if (!res.ok) {
				const payload = await res.json().catch(() => ({}));
				throw new Error(payload?.message || "Failed to save photo");
			}
		} catch (e: any) {
			setGeneralError(`Error al guardar la foto: ${normalizeApiError(e)}`);
			show({ variant: "error", title: "Error al guardar foto", message: normalizeApiError(e) });
			setSavingPhoto(false);
			return;
		} finally {
			setSavingPhoto(false);
		}

		// Save video
		setSavingVideo(true);
		try {
			const vPath = videoPath(currentUid);
			await uploadVideo(videoFile, vPath);

			const thumbBlob = await grabVideoFrame(videoFile, 1);
			const tPath = thumbPath(currentUid, vPath);
			await uploadThumb(thumbBlob, tPath);

			const apiBase = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001") + "/api";
			const res = await fetch(`${apiBase}/professionals/profile`, {
				method: "PATCH",
				headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
				body: JSON.stringify({
					introVideoUrl: `storage://dev-assets/${vPath}`,
					videoThumbUrl: `storage://dev-assets/${tPath}`,
				}),
			});
			if (!res.ok) {
				const payload = await res.json().catch(() => ({}));
				throw new Error(payload?.message || "Failed to save video");
			}
		} catch (e: any) {
			setGeneralError(`Error al guardar el video: ${normalizeApiError(e)}`);
			show({ variant: "error", title: "Error al guardar video", message: normalizeApiError(e) });
			setSavingVideo(false);
			return;
		} finally {
			setSavingVideo(false);
		}

		// Move to next step
		const next = nextStep(step);
		router.push(`/professionals/profile-builder?step=${next}`);
	}, [router, step, photoFile, videoFile, uid, accessToken, show]);

	return (
		<section className="space-y-16">
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
				{/* Profile photo */}
				<div className="space-y-4">
					<div className="flex items-center justify-between">
						<Label htmlFor="profile-photo" className="text-xl font-medium">
							Foto de perfil
						</Label>
					</div>
					
					<div className="flex flex-col items-center gap-6">
						<div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-border bg-muted">
							{photoPreview ? (
								<img src={photoPreview} alt="Vista previa" className="h-full w-full object-cover" />
							) : profile?.photoUrl ? (
								<img src={profile.photoUrl} alt="Foto actual" className="h-full w-full object-cover" />
							) : (
								<div className="flex h-full w-full flex-col items-center justify-center gap-2 text-xs text-muted-foreground">
									<ImageIcon className="h-6 w-6" />
									<span>Sin foto</span>
								</div>
							)}
						</div>
						
						<div className="flex flex-col items-center gap-4 w-full">
							<div className="space-y-2 w-full">
								<label htmlFor="profile-photo" className="cursor-pointer block">
									<input
										id="profile-photo"
										type="file"
										accept="image/*"
										onChange={(event) => onPickPhoto(event.target.files?.[0] || null)}
										className="hidden"
										disabled={savingPhoto}
									/>
									<div className="flex justify-center">
										<Button
											type="button"
											variant="outline"
											disabled={savingPhoto}
											onClick={(e) => {
												e.preventDefault();
												document.getElementById("profile-photo")?.click();
											}}
										>
											<Upload className="mr-2 h-4 w-4" />
											{photoFile ? "Cambiar imagen" : "Seleccionar imagen"}
										</Button>
									</div>
								</label>
								{photoFile && (
									<p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
										<FileText className="h-4 w-4" />
										{photoFile.name} ({(photoFile.size / 1024 / 1024).toFixed(2)} MB)
									</p>
								)}
								{!photoFile && (
									<p className="text-sm text-muted-foreground text-center">
										Selecciona una imagen (máx. 10MB)
									</p>
								)}
							</div>
						</div>
					</div>
				</div>

				{/* Introduction video */}
				<div className="space-y-4">
					<div className="flex items-center justify-between">
						<Label htmlFor="intro-video" className="text-xl font-medium">
							Video de presentación
						</Label>
					</div>
					
					<div className="flex flex-col items-center gap-6">
						<div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted/20">
							{videoPreviewUrl ? (
								<video className="h-full w-full" controls src={videoPreviewUrl} />
							) : profile?.introVideoUrl ? (
								<video
									className="h-full w-full"
									controls
									src={profile.introVideoUrl}
									poster={profile.videoThumbUrl ?? undefined}
								/>
							) : (
								<div className="flex h-full w-full flex-col items-center justify-center gap-3 text-sm text-muted-foreground">
									<Video className="h-12 w-12" />
									<span>Sin video seleccionado</span>
								</div>
							)}
						</div>
						
						<div className="flex flex-col items-center gap-4 w-full">
							<div className="space-y-2 w-full">
								<label htmlFor="intro-video" className="cursor-pointer block">
									<input
										id="intro-video"
										type="file"
										accept="video/*"
										onChange={(event) => onPickVideo(event.target.files?.[0] || null)}
										className="hidden"
										disabled={savingVideo}
									/>
									<div className="flex justify-center">
										<Button
											type="button"
											variant="outline"
											disabled={savingVideo}
											onClick={(e) => {
												e.preventDefault();
												document.getElementById("intro-video")?.click();
											}}
										>
											<Upload className="mr-2 h-4 w-4" />
											{videoFile ? "Cambiar video" : "Seleccionar video"}
										</Button>
									</div>
								</label>
								{videoFile && (
									<p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
										<FileText className="h-4 w-4" />
										{videoFile.name} ({(videoFile.size / 1024 / 1024).toFixed(2)} MB)
									</p>
								)}
								{!videoFile && (
									<p className="text-sm text-muted-foreground text-center">
										Selecciona un video (máx. 200MB)
									</p>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className="space-y-4">
				{generalError && (
					<div className="rounded-xl border border-destructive/20 bg-destructive/10 px-5 py-3 text-sm text-destructive">
						{generalError}
					</div>
				)}
				
				<div className="flex justify-end">
					<Button
						type="button"
						onClick={handleContinue}
						disabled={savingPhoto || savingVideo}
						size="lg"
						className="w-full sm:w-auto"
					>
						{savingPhoto || savingVideo ? (
							<>Guardando archivos…</>
						) : (
							<>
								Guardar y continuar
							</>
						)}
					</Button>
				</div>
			</div>
		</section>
	);
}
