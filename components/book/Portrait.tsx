import Image from "next/image";

/** My photograph. Every place that shows it uses this print, so size, crop and caption are always the same. */
export default function Portrait() {
  return (
    <figure className="photo">
      <span className="photo-print">
        <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/shoaib-tippu.jpg`} alt="Shoaib Tippu, wearing a cap and a dark blue T-shirt" width={560} height={700} sizes="280px" loading="eager" />
      </span>
      <figcaption className="note mt-2">Shoaib Tippu, Islamabad</figcaption>
    </figure>
  );
}
