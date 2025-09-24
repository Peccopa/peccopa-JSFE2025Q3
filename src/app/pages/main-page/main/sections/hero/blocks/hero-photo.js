import Component from '@/components/Component';
// import photo from './photo.webp';
import { hero_photo, hero_photo_img } from '@/styles.modules';

export const heroPhoto = new Component({
  element: 'div',
  classes: [hero_photo],
  children: [
    new Component({
      element: 'div',
      title: 'The girl in the mountains',
      classes: [hero_photo_img],
    }),
  ],
});
