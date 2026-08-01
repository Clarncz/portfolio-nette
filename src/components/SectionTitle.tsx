type SectionTitleProps = {
  title: string;
  subtitle: string;
};

const SectionTitle = ({ title, subtitle }: SectionTitleProps) => {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="mt-4 text-4xl font-bold text-gray-800 md:text-5xl bg-gradient-to-r from-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
        {title}
      </h2>

      <p className="mt-4 text-gray-500">
        {subtitle}
      </p>
    </div>
  );
};

export default SectionTitle;