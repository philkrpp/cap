// Whether ASSEMBLY_BASE_URL points at Cap's own speech service, which speaks
// the AssemblyAI API plus speaker sessions, instead of AssemblyAI itself.
export function isCapSpeechService(baseUrl: string | undefined): boolean {
	if (!baseUrl) return false;
	let url: URL;
	try {
		url = new URL(baseUrl);
	} catch {
		return false;
	}
	if (url.protocol !== "https:" && url.protocol !== "http:") return false;
	const host = url.hostname.toLowerCase().replace(/\.+$/, "");
	return (
		host !== "" &&
		host !== "assemblyai.com" &&
		!host.endsWith(".assemblyai.com")
	);
}
