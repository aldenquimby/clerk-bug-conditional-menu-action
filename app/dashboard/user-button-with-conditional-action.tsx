'use client';
import { UserButton } from "@clerk/nextjs";
import { useState } from "react";

export function UserButtonWithConditionalAction() {
  const [showItem, setShowItem] = useState(false);

  return (
    <div>
      <button
        className="button"
        onClick={() => setTimeout(() => setShowItem(prev => !prev), 5000)}
      >
        Toggle action in 5 seconds
      </button>
      <UserButton>
        <UserButton.MenuItems>
          {showItem ? (
            <UserButton.Action
              label="Custom action"
              labelIcon={<span>⭐</span>}
              onClick={() => { console.log('Custom action clicked'); }}
            />
          ) : null}
        </UserButton.MenuItems>
      </UserButton>
    </div>
  )
}