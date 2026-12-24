import { useEffect } from 'react';

interface PageMetaProps {
  title: string;
  description: string;
}

const DEFAULT_TITLE = 'Concept Made Easy Classes | Understand. Learn. Succeed.';

export default function PageMeta({ title, description }: PageMetaProps) {
  useEffect(() => {
    const fullTitle = title.includes('Concept Made Easy')
      ? title
      : `${title} | Concept Made Easy Classes`;
    document.title = fullTitle;

    const updateMeta = (selector: string, attribute: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute(attribute, value);
      }
    };

    updateMeta('meta[name="description"]', 'content', description);
    updateMeta('meta[property="og:title"]', 'content', fullTitle);
    updateMeta('meta[property="og:description"]', 'content', description);

    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title, description]);

  return null;
}
