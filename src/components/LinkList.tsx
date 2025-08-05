import React from 'react';
import { Link } from '../types';

interface Props {
  links: Link[];
}

const LinkList: React.FC<Props> = ({ links }) => {
  return (
    <ul>
      {links.map(link => (
        <li key={link.id}>
          <strong>{link.title}</strong> – <a href={link.url} target="_blank" rel="noreferrer">{link.url}</a>
          <p>{link.description}</p>
          <small>Tags: {link.tags.join(', ')}</small>
        </li>
      ))}
    </ul>
  );
};

export default LinkList;
