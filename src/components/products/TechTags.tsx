type TechTagsProps = {
  tags: string[];
};

export default function TechTags({ tags }: TechTagsProps) {
  return (
    <div className="tech-tags">
      {tags.map((tag) => (
        <span className="tech-tag" key={tag}>
          {tag}
        </span>
      ))}
    </div>
  );
}
