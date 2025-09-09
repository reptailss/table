import React, {forwardRef, useEffect, useImperativeHandle, useState} from "react";
import {SuggestionProps} from "@tiptap/suggestion/dist/suggestion";

export const MentionListDocTemplateGenerator = forwardRef((props: SuggestionProps, ref) => {
	
	const [selectedIndex, setSelectedIndex] = useState(0);
	
	const selectItem = (index: number) => {
		const item = props.items[index];
		if (item) {
			props.command(item);
		}
	};
	
	const upHandler = () => {
		setSelectedIndex(
			(selectedIndex + props.items.length - 1) % props.items.length
		);
	};
	
	const downHandler = () => {
		setSelectedIndex((selectedIndex + 1) % props.items.length);
	};
	
	const enterHandler = () => {
		selectItem(selectedIndex);
	};
	
	useEffect(() => setSelectedIndex(0), [props.items]);
	
	useImperativeHandle(ref, () => ({
		onKeyDown: ({event}) => {
			if (event.key === "ArrowUp") {
				upHandler();
				return true;
			}
			
			if (event.key === "ArrowDown") {
				downHandler();
				return true;
			}
			
			if (event.key === "Enter") {
				enterHandler();
				return true;
			}
			
			return false;
		}
	}));
	
	return (
		<div style={{
			overflowY: 'auto',
			maxHeight: '300px'
		}} className="items">
			{props?.items?.length ? (
				props.items.map((item, index) => (
					<button
						className={`item ${index === selectedIndex ? "is-selected" : ""}`}
						key={index}
						onClick={() => selectItem(index)}
					>
						{item.label}({item.context})
					</button>
				))
			) : (
				<div className="item">Нічого не знайдено...</div>
			)}
		</div>
	);
});

