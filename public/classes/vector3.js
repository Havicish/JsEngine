export class Vector3 {
  constructor(X = null, Y = null, Z = null) {
    this.X = X;
    this.Y = Y;
    this.Z = Z;

    if (this.X == null && this.Y == null && this.Z == null) {
      this.X = 0;
      this.Y = 0;
      this.Z = 0;
    } else if (this.X != null && this.Y == null && this.Z == null) {
      this.Y = this.X;
      this.Z = this.X;
    } else if (this.X != null && this.Y != null && this.Z == null) {
      this.Z = this.Y;
    }
  }

  Add(VectorOrNumber) {
    if (typeof VectorOrNumber == "number") {
      return new Vector3(this.X + VectorOrNumber, this.Y + VectorOrNumber, this.Z + VectorOrNumber);
    } else {
      return new Vector3(this.X + VectorOrNumber.X, this.Y + VectorOrNumber.Y, this.Z + VectorOrNumber.Z);
    }
  }

  Sub(VectorOrNumber) {
    if (typeof VectorOrNumber == "number") {
      return new Vector3(this.X - VectorOrNumber, this.Y - VectorOrNumber, this.Z - VectorOrNumber);
    } else {
      return new Vector3(this.X - VectorOrNumber.X, this.Y - VectorOrNumber.Y, this.Z - VectorOrNumber.Z);
    }
  }

  Mul(VectorOrNumber) {
    if (typeof VectorOrNumber == "number") {
      return new Vector3(this.X * VectorOrNumber, this.Y * VectorOrNumber, this.Z * VectorOrNumber);
    } else {
      return new Vector3(this.X * VectorOrNumber.X, this.Y * VectorOrNumber.Y, this.Z * VectorOrNumber.Z);
    }
  }

  Div(VectorOrNumber) {
    if (typeof VectorOrNumber == "number") {
      return new Vector3(this.X / VectorOrNumber, this.Y / VectorOrNumber, this.Z / VectorOrNumber);
    } else {
      return new Vector3(this.X / VectorOrNumber.X, this.Y / VectorOrNumber.Y, this.Z / VectorOrNumber.Z);
    }
  }
}