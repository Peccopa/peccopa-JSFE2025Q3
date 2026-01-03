import BaseComponent from '../core/BaseComponent';

export type ListenersMap = Record<string, EventListener>;
export type AttributeValue = string | number | boolean | null | undefined;
export type AttributesMap = Record<string, AttributeValue>;

export interface BaseComponentProps {
  tag?: string;
  parent?: BaseComponent | null;
  classes?: string[] | string;
  children?: BaseComponent[];
  listeners?: ListenersMap;
  attributes?: AttributesMap;
  content?: string | number | Node;
  id?: string;
  title?: string;
  src?: string;
  href?: string;
  type?: string;
  alt?: string;
  name?: string;
  lfor?: string;
  placeholder?: string;
}

export interface SourceProps extends BaseComponentProps {
  words: string[];
}
