import {DeviceEventEmitter, EventSubscription, Platform} from 'react-native';

import Qiniu, {uploadParams, onNativeEvent, onEvent} from './src/NativeQiniu'

export type {uploadParams, onNativeEvent, onEvent}

let listener: EventSubscription | undefined;

export const QNEngine = {

  startTask(params: uploadParams): Promise<string> {
    const uploadParams = {...params}
    if (undefined === uploadParams.isAsyncTask) {
      uploadParams.isAsyncTask = false
    }
    return Qiniu.startTask(uploadParams)
  },
  resumeTask(taskId: string) {
    Qiniu.resumeTask(taskId)
  },
  pauseTask(taskId: string) {
    Qiniu.pauseTask(taskId)
  },
  eventEmitter({onComplete, onError, onProgress}: onEvent) {
    this.removeEmitter();
    const handler = (event: onNativeEvent) => {
      switch (event.type) {
        case 'onProgress':
          onProgress && onProgress(event)
          break
        case 'onError':
          onError && onError(event)
          break
        case 'onComplete':
          onComplete && onComplete(event)
          break
      }
    }
    // harmony 端 ArkTS TurboModule 仍通过 emitDeviceEvent('qiniuEvent') 发送事件
    listener = (Platform.OS as string) === 'harmony'
      ? DeviceEventEmitter.addListener('qiniuEvent', handler)
      : Qiniu.onQiniuEvent(event => handler(event as onNativeEvent));
  },
  removeEmitter() {
    listener?.remove();
    listener = undefined;
  }
};
