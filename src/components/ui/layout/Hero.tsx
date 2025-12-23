type HeroProps = {
  title: string;
  description: string;
};

export function Hero({ title, description }: HeroProps) {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto text-center">
        <h2
          className="
            text-5xl font-bold mb-6
            text-[color:var(--text-primary)]
          "
        >
          {title}
        </h2>

        <p
          className="
            text-xl mb-12 max-w-3xl mx-auto
            text-[color:var(--text-secondary)]
          "
        >
          {description}
        </p>
      </div>
    </section>
  );
}
