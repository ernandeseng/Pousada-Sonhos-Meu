import data from './placeholder-images.json';

type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

const images: ImagePlaceholder[] = data.placeholderImages;

export const imageMap = new Map<string, ImagePlaceholder>(images.map(image => [image.id, image]));
