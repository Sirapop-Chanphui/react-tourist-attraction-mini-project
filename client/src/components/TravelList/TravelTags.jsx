import { useTagSearch } from "../../hooks/useTagSearch";
function TravelTags({ tags, search, onTagClick }) {
  const { selected, toggleTag } = useTagSearch(search, onTagClick);

  const tagClass = (tag) =>
    `cursor-pointer underline transition-colors ${
      selected.includes(tag)
        ? "text-blue-400 font-semibold"
        : "text-gray-500 hover:text-blue-400"
    }`;

  return (
    <div className="text-sm space-x-2 caret-transparent">
      <span className="text-gray-500">หมวด </span>

      {tags.slice(0, -1).map((tag) => (
        <span
          key={tag}
          className={tagClass(tag)}
          onClick={() => toggleTag(tag)}
        >
          {tag}
        </span>
      ))}

      <span className="text-gray-500">และ</span>

      <span
        className={tagClass(tags.at(-1))}
        onClick={() => toggleTag(tags.at(-1))}
      >
        {tags.at(-1)}
      </span>
    </div>
  );
}

export default TravelTags;
