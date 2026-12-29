const facts = [
  ["Currently", "Junior .NET Developer, Solveetech Solutions"],
  ["Based in", "Kathmandu, Nepal"],
  ["Exploring", "Linux, Docker, Azure and DevOps"],
];

export default function AtAGlance() {
  return (
    <div className="container-page pb-12 md:pb-16">
      <dl className="grid gap-x-12 gap-y-5 border-t border-border pt-7 sm:grid-cols-3">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-1 font-medium leading-snug">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
