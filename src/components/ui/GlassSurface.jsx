import React from 'react';
import './GlassSurface.css';

const GlassSurface = ({
    children,
    width = 'auto',
    height = 'auto',
    borderRadius = 16,
    className = '',
    ...props
}) => {
    const style = {
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        borderRadius: typeof borderRadius === 'number' ? `${borderRadius}px` : borderRadius,
        ...props.style
    };

    return (
        <div
            className={`glass-surface ${className}`}
            style={style}
            {...props}
        >
            {children}
        </div>
    );
};

export default GlassSurface;