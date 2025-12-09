export class ObjectBase {
  constructor() {
    this.Name;
    this.UID = Math.random().toString(36).substring(2, 11);
    this.Scene;
    this.Parent;
    this.Children = [];
  }
}