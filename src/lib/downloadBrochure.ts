export const downloadBrochure = async (
  filename = "Sumangali-Plotza-Brochure.pdf"
) => {
  const url = "/brochure.pdf";
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed");
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  } catch {
    window.open(url, "_blank");
  }
};
