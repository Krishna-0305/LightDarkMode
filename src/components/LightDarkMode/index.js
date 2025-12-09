import {Component} from 'react'

import './index.css'

class LightDarkMode extends Component {
  state = {isDark: false}

  toggleMode = () => {
    this.setState(prev => ({isDark: !prev.isDark}))
  }

  render() {
    const {isDark} = this.state
    return (
      <div className={isDark ? 'darkMode' : 'lightMode'}>
        <h1>Click to change Mode</h1>
        <button type="button" onClick={this.toggleMode}>
          {isDark ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>
    )
  }
}

export default LightDarkMode
