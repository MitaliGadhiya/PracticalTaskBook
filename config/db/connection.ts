import { connect } from 'mongoose'

export class Connection {
  public async connections(): Promise<void> {
    return connect("mongodb://127.0.0.1:27017/Booking")
      .then(() => {
        console.log("connection established")
      })
      .catch((error: Error) => {
       
        console.log(error)
      })
  }
}