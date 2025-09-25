export function USAFlag({ className = "w-5 h-5" }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 60 40"
            className={className}
            xmlns="http://www.w3.org/2000/svg"
        >
            {/* Red stripes */}
            <rect x="0" y="0" width="60" height="3.08" fill="#B22234" />
            <rect x="0" y="6.15" width="60" height="3.08" fill="#B22234" />
            <rect x="0" y="12.31" width="60" height="3.08" fill="#B22234" />
            <rect x="0" y="18.46" width="60" height="3.08" fill="#B22234" />
            <rect x="0" y="24.62" width="60" height="3.08" fill="#B22234" />
            <rect x="0" y="30.77" width="60" height="3.08" fill="#B22234" />
            <rect x="0" y="36.92" width="60" height="3.08" fill="#B22234" />

            {/* White stripes */}
            <rect x="0" y="3.08" width="60" height="3.08" fill="#FFFFFF" />
            <rect x="0" y="9.23" width="60" height="3.08" fill="#FFFFFF" />
            <rect x="0" y="15.38" width="60" height="3.08" fill="#FFFFFF" />
            <rect x="0" y="21.54" width="60" height="3.08" fill="#FFFFFF" />
            <rect x="0" y="27.69" width="60" height="3.08" fill="#FFFFFF" />
            <rect x="0" y="33.85" width="60" height="3.08" fill="#FFFFFF" />

            {/* Blue canton */}
            <rect x="0" y="0" width="24" height="18.46" fill="#3C3B6E" />

            {/* Stars (simplified as small circles) */}
            <circle cx="3" cy="3" r="1" fill="#FFFFFF" />
            <circle cx="6" cy="3" r="1" fill="#FFFFFF" />
            <circle cx="9" cy="3" r="1" fill="#FFFFFF" />
            <circle cx="12" cy="3" r="1" fill="#FFFFFF" />
            <circle cx="15" cy="3" r="1" fill="#FFFFFF" />
            <circle cx="18" cy="3" r="1" fill="#FFFFFF" />
            <circle cx="21" cy="3" r="1" fill="#FFFFFF" />

            <circle cx="4.5" cy="6" r="1" fill="#FFFFFF" />
            <circle cx="7.5" cy="6" r="1" fill="#FFFFFF" />
            <circle cx="10.5" cy="6" r="1" fill="#FFFFFF" />
            <circle cx="13.5" cy="6" r="1" fill="#FFFFFF" />
            <circle cx="16.5" cy="6" r="1" fill="#FFFFFF" />
            <circle cx="19.5" cy="6" r="1" fill="#FFFFFF" />

            <circle cx="3" cy="9" r="1" fill="#FFFFFF" />
            <circle cx="6" cy="9" r="1" fill="#FFFFFF" />
            <circle cx="9" cy="9" r="1" fill="#FFFFFF" />
            <circle cx="12" cy="9" r="1" fill="#FFFFFF" />
            <circle cx="15" cy="9" r="1" fill="#FFFFFF" />
            <circle cx="18" cy="9" r="1" fill="#FFFFFF" />
            <circle cx="21" cy="9" r="1" fill="#FFFFFF" />

            <circle cx="4.5" cy="12" r="1" fill="#FFFFFF" />
            <circle cx="7.5" cy="12" r="1" fill="#FFFFFF" />
            <circle cx="10.5" cy="12" r="1" fill="#FFFFFF" />
            <circle cx="13.5" cy="12" r="1" fill="#FFFFFF" />
            <circle cx="16.5" cy="12" r="1" fill="#FFFFFF" />
            <circle cx="19.5" cy="12" r="1" fill="#FFFFFF" />

            <circle cx="3" cy="15" r="1" fill="#FFFFFF" />
            <circle cx="6" cy="15" r="1" fill="#FFFFFF" />
            <circle cx="9" cy="15" r="1" fill="#FFFFFF" />
            <circle cx="12" cy="15" r="1" fill="#FFFFFF" />
            <circle cx="15" cy="15" r="1" fill="#FFFFFF" />
            <circle cx="18" cy="15" r="1" fill="#FFFFFF" />
            <circle cx="21" cy="15" r="1" fill="#FFFFFF" />
        </svg>
    )
}
