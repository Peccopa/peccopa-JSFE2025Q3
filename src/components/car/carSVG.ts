import type { BaseComponentProps } from '@/types/components/base';
import BaseComponent from '@/core/components/BaseComponent';
import styles from './carSVG.module.scss';
import { pathsData } from './pathsData';

export default class Car extends BaseComponent {
  constructor(props?: Omit<BaseComponentProps, 'tag' | 'namespace'>) {
    super({
      tag: 'svg',
      namespace: 'svg',
      classes: styles.car,
      attributes: {
        viewBox: '41.2989 -150.5226 1070.3629 361.7383',
      },
      ...props,
    });

    this.createPaths();
  }

  private createPaths() {
    pathsData.forEach(({ d, fill }) => {
      const path = new BaseComponent({
        tag: 'path',
        namespace: 'svg',
        attributes: { d, fill, 'fill-rule': 'evenodd' },
      });
      this.setChild(path);
    });
  }

  setColor(color: string): this {
    const car = this.children[0];
    car.setAttributes({ fill: color });
    return this;
  }
}
