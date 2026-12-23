"use client";

import { useEffect, useState } from "react";
import { isRecentlyPublished } from "@/lib/utils";

/**
 * NEW tag that expires two weeks after publish. Pages are prerendered, so the
 * date is re-checked in the browser — otherwise the tag would linger until the
 * next deploy.
 */
export function NewBadge({ publishedAt }: { readonly publishedAt: string }) {
	const [visible, setVisible] = useState(true);

	useEffect(() => {
		setVisible(isRecentlyPublished(publishedAt));
	}, [publishedAt]);

	return visible ? <span className="new">NEW</span> : null;
}
