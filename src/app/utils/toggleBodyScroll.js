import getScrollWidth from '@/utils/getScrollWidth';

export default function () {
  if (document.body.style.overflow === 'hidden') {
    document.body.style.overflow = '';
    document.body.style.marginRight = `0px`;
  } else {
    document.body.style.overflow = 'hidden';
    document.body.style.marginRight = `${getScrollWidth()}px`;
  }
  return document.body;
}
