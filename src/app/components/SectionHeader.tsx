import CircleLabel from "./CircleLabel";

export default function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center">
      <CircleLabel title={title} />
    </div>
  );
}
