export const useTagSearch = (search, onTagClick) => {
    const selected = search.split(" ").filter(Boolean);
  
    const toggleTag = (tag) => {
      onTagClick((prev) => {
        const words = prev.split(" ").filter(Boolean);
        return words.includes(tag)
          ? words.filter((w) => w !== tag).join(" ")
          : [...words, tag].join(" ");
      });
    };
  
    return { selected, toggleTag };
  };
  