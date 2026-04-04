export type AutoFormatDataType = 'amount' | 'integer' | 'date' | 'text';

export interface MapRow {
	id: string;
	label: string;
	queryType: 'sample';
	imageUrl: string;
	description: string;
	subLabel: string;
	visible: boolean;
	dataUrl: string;
	configUrl: string;
}

export type Direction = 'top' | 'top-left' | 'top-right' | 'bottom' | 'bottom-left' | 'bottom-right' | 'left' | 'right';
export type Align = 'center' | 'start' | 'end';

export interface MapConfig {
	version: string;
	config: {
		mapState: {
			latitude: number;
			longitude: number;
			zoom: number;
			bearing: number;
			pitch: number;
			dragRotate: boolean;
			isSplit: boolean;
		};
		mapStyle: {
			styleType: string;
			topLayerGroups: Record<string, boolean>;
			visibleLayerGroups: Record<string, boolean>;
		};
	};
}
