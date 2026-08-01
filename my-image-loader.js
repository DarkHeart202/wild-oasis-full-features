export default function myImageLoader({ src, width, quality }) {
  const imageSrc = typeof src === "object" ? src.src : src;
  if (imageSrc.startsWith("http")) {
    const CLOUD_NAME = "i2ws1dpa";
    return `https://res.cloudinary.com/${CLOUD_NAME}/image/fetch/f_auto,c_limit,w_${width},q_${quality || "auto"}/${src}`;
  }
  return imageSrc;
}
