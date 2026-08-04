import React from 'react';

export interface CardItem {
  id: string | number;
  title: string;
  subtitle: string;
  imageUrl: string;
}

export interface HoverRevealCardsProps {
  items: CardItem[];
  className?: string;
  cardClassName?: string;
  onCardClick?: (item: CardItem) => void;
}

const HoverRevealCards: React.FC<HoverRevealCardsProps> = ({
  items,
  className = '',
  cardClassName = '',
  onCardClick,
}) => {
  return (
    <div
      role="list"
      className={`group grid w-full max-w-7xl grid-cols-1 gap-6 p-4 sm:grid-cols-2 md:grid-cols-4 mx-auto ${className}`}
    >
      {items.map((item) => (
        <div
          key={item.id}
          role="listitem"
          aria-label={`${item.title}, ${item.subtitle}`}
          tabIndex={0}
          onClick={() => onCardClick && onCardClick(item)}
          className={`relative h-80 cursor-pointer overflow-hidden rounded-2xl bg-cover bg-center shadow-lg transition-all duration-500 ease-in-out group-hover:scale-[0.97] group-hover:opacity-60 group-hover:blur-[2px] hover:!scale-105 hover:!opacity-100 hover:!blur-none focus-visible:!scale-105 focus-visible:!opacity-100 focus-visible:!blur-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background ${cardClassName}`}
          style={{ backgroundImage: `url(${item.imageUrl})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-widest text-red-300 opacity-90">
              {item.subtitle}
            </p>
            <h3 className="mt-1 text-lg font-bold leading-snug">{item.title}</h3>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HoverRevealCards;