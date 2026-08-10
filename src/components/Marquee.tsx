const items = [
  "Amman Coffee Festival",
  "Coldplay",
  "Andrea Bocelli",
  "Saudi Culture Week Athens",
  "Black Coffee",
  "Yanni",
  "Tom Jones",
  "Nike",
  "Jacquemus",
];

export default function Marquee() {
  const row = (
    <div className="marquee-row">
      {items.map((item) => (
        <span className="marquee-item" key={item}>
          {item}
          <span className="dot">.</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee">
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  );
}
