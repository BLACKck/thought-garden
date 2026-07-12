Component({
  properties: {
    role: { type: String, value: 'user' }, // 'user' | 'master'
    content: { type: String, value: '' },
    masterName: { type: String, value: '' },
    avatarUrl: { type: String, value: '' },
    time: { type: String, value: '' }
  }
});
