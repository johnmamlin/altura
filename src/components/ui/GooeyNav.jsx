import { useRef, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './GooeyNav.css';

const GooeyNav = ({
  items,
  initialActiveIndex = 0
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const navRef = useRef(null);
  const indicatorRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(initialActiveIndex);

  const updateIndicatorPosition = element => {
    if (!containerRef.current || !indicatorRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const pos = element.getBoundingClientRect();

    const styles = {
      left: `${pos.x - containerRect.x}px`,
      top: `${pos.y - containerRect.y}px`,
      width: `${pos.width}px`,
      height: `${pos.height}px`
    };
    Object.assign(indicatorRef.current.style, styles);
  };

  const handleClick = (e, index) => {
    const liEl = e.currentTarget;
    if (activeIndex === index) return;

    setActiveIndex(index);
    updateIndicatorPosition(liEl);

    // Smooth navigation using React Router
    navigate(items[index].href);
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const liEl = e.currentTarget.parentElement;
      if (liEl) {
        handleClick({ currentTarget: liEl }, index);
      }
    }
  };

  useEffect(() => {
    if (!navRef.current || !containerRef.current) return;
    const activeLi = navRef.current.querySelectorAll('li')[activeIndex];
    if (activeLi) {
      updateIndicatorPosition(activeLi);
    }

    const resizeObserver = new ResizeObserver(() => {
      const currentActiveLi = navRef.current?.querySelectorAll('li')[activeIndex];
      if (currentActiveLi) {
        updateIndicatorPosition(currentActiveLi);
      }
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, [activeIndex]);

  // Update active index based on current route
  useEffect(() => {
    const currentPath = location.pathname;
    const activeItemIndex = items.findIndex(item => item.href === currentPath);
    if (activeItemIndex !== -1 && activeItemIndex !== activeIndex) {
      setActiveIndex(activeItemIndex);
    }
  }, [location.pathname, items, activeIndex]);

  return (
    <div className="gooey-nav-container" ref={containerRef}>
      <nav>
        <ul ref={navRef}>
          {items.map((item, index) => (
            <li key={index} className={activeIndex === index ? 'active' : ''}>
              <Link
                to={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(e, index);
                }}
                onKeyDown={e => handleKeyDown(e, index)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <span className="simple-indicator" ref={indicatorRef} />
    </div>
  );
};

export default GooeyNav;
