import React from "react"
import ResponsiveContainer from "../components/ui/responsive-container"
import AngleDown from "../components/icons/angle-down"

export default function APBlock() {
  return (
    <div className="apblock base-section">
      <ResponsiveContainer className="apblock__container">
        <div className="ap" data-component-ap>
          <div className="ap__item" data-component-ap-item>
            <span className="ap__label">Тип разъёма</span>
            <AngleDown className="ap__arrow" />
          </div>

          <div
            className="ap__content-wrapper"
            data-component-ap-content-wrapper
          >
            <div className="ap__content" data-component-ap-content>
              <label>
                <input type="checkbox" />
                AC
              </label>
              <label>
                <input type="checkbox" />
                DC
              </label>
            </div>
          </div>
        </div>

        <button id="trigger">Height!</button>
      </ResponsiveContainer>
    </div>
  )
}
