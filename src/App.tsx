import React, { useState, useEffect } from 'react';
import LinkForm from './components/LinkForm';
import LinkList from './components/LinkList';
import SearchBar from './components/SearchBar';
import { Link } from './types';

const App: React.FC = () => {
  const [links, setLinks] = useState<Link[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Load links from localStorage on mount
  useEffect(() => {
    const storedLinks = localStorage.getItem('links');
    if (storedLinks) {
      setLinks(JSON.parse(storedLinks));
    }
  }, []);

  // Save to localStorage on update
  useEffect(() => {
    localStorage.setItem('links', JSON.stringify(links));
  }, [links]);

  const addLink = (title: string, url: string, description: string, tags: string[]) => {
    const newLink: Link = {
      id: Date.now(),
      title,
      url,
      description,
      tags
    };
    setLinks(prev => [...prev, newLink]);
  };

  const filteredLinks = links.filter(link =>
    link.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    link.url.toLowerCase().includes(searchTerm.toLowerCase()) ||
    link.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    link.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div>
      <h1>Links Vault</h1>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <LinkForm addLink={addLink} />
      <LinkList links={filteredLinks} />
    </div>
  );
};

export default App;
