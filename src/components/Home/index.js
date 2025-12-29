import './index.css'

import {Component} from 'react'
import Loader from 'react-loader-spinner'

class Home extends Component {
  state = {packagesList: [], isLoding: true}

  componentDidMount() {
    this.getMountData()
  }

  getMountData = async () => {
    const option = {
      method: 'GET',
    }
    const responce = await fetch('https://apis.ccbp.in/tg/packages', option)
    if (responce.ok) {
      const data = await responce.json()
      const newData = data.packages.map(each => ({
        id: each.id,
        name: each.name,
        imageUrl: each.image_url,
        description: each.description,
      }))
      this.setState({packagesList: newData, isLoding: false})
    }
  }

  render() {
    const {packagesList, isLoding} = this.state
    console.log(isLoding)
    return (
      <div className="bg-color loader">
        {isLoding ? (
          <div data-testid="loader">
            <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
          </div>
        ) : (
          <div className="bg-color">
            <h1 className="h1">Travel Guide</h1>
            <ul>
              {packagesList.map(each => (
                <li className="li" key={each.id}>
                  <img src={each.imageUrl} className="img" alt={each.name} />
                  <h1>{each.name}</h1>
                  <p>{each.description}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}

export default Home
