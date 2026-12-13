// The hero photo, full bleed on a shirt-black panel with the dashed stitching, IL neck label and caption of a graphic tee.
export default function Portrait({ site }) {
  return (
    <figure className="tee reveal">
      <span className="tee-label" aria-hidden="true">IL</span>
      <img src={site.photos.me} alt={`Photo of ${site.name}`} decoding="async" />
      <figcaption className="tee-caption">
        <span>{site.print.kicker}</span>
        <b>{site.print.date}</b>
      </figcaption>
    </figure>
  )
}
