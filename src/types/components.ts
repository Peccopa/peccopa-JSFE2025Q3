import BaseComponent from '@/core/baseComponent';

export type ListenersMap = Record<string, EventListener>;
export type AttributeValue = string | number | boolean | null | undefined;
export type AttributesMap = Record<string, AttributeValue>;
export type Namespace = 'html' | 'svg';

export type BaseComponentProps = {
  tag?: string;
  namespace?: 'html' | 'svg';
  parent?: BaseComponent | null;
  classes?: string[] | string;
  children?: BaseComponent[];
  listeners?: ListenersMap;
  attributes?: AttributesMap;
  content?: string | number | Node;
  id?: string;
  title?: string;
  source?: string;
  href?: string;
  type?: string;
  alt?: string;
  name?: string;
  htmlFor?: string;
  placeholder?: string;
};
