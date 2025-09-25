import getScrollWidth from '@/utils/getScrollWidth';

export default function getScreenWidth() {
  return document.documentElement.clientWidth + getScrollWidth();
}
