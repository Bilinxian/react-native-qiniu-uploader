import type {CodegenTypes, TurboModule} from 'react-native';
import {TurboModuleRegistry} from 'react-native';

export type uploadParams = {
  id: string
  filePath: string
  upKey: string
  upToken: string
  isAsyncTask?: boolean
}

export type onEvent = {
  onError: (event: onNativeEvent) => void;
  onComplete: (event: onNativeEvent) => void;
  onProgress: (event: onNativeEvent) => void;
};
export type onNativeEvent = {
  type: 'onError' | 'onComplete' | 'onProgress';
  code: string;
  msg: string;
  id?: string
  percent?: string | number
};

// Android / iOS 原生发出的事件体，type 取值为 onError / onComplete / onProgress
export type QiniuNativeEvent = {
  type: string;
  code: string;
  msg: string;
  id?: string;
  percent?: string;
};

export interface Spec extends TurboModule {
  startTask(params: uploadParams): Promise<string>;
  resumeTask(taskId: string): void;
  pauseTask(taskId: string): void;

  readonly onQiniuEvent: CodegenTypes.EventEmitter<QiniuNativeEvent>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('Qiniu');
