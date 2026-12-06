/** @jsx jsx */
import 'test-utils/next-env'
import { render } from '@testing-library/react'
import { jsx, ThemeProvider } from '@emotion/react'
import styled from '@emotion/styled'

const ROW_COUNT = 24
const theme = { accent: 'rgb(12, 34, 56)' }
const rows = Array.from({ length: ROW_COUNT }, (_, index) => ({
  id: index,
  color: `hsl(${index * 13}, 68%, 42%)`
}))

const getRowClassNames = container =>
  Array.from(container.querySelectorAll('[data-row-id]')).map(
    row => row.className
  )

test('styled interpolation calls stay bounded when unchanged rows rerender', () => {
  const interpolate = jest.fn(({ color, theme }) => color || theme.accent)
  const Row = styled.div`
    color: ${interpolate};
  `
  const handleHover = jest.fn()

  function Table({ hovered }) {
    return (
      <div data-hovered={hovered} role="rowgroup">
        {rows.map(row => (
          <Row
            key={row.id}
            className="row"
            color={row.color}
            data-row-id={row.id}
            onMouseEnter={handleHover}
          >
            {row.id}
          </Row>
        ))}
      </div>
    )
  }

  const { container, rerender } = render(
    <ThemeProvider theme={theme}>
      <Table hovered={null} />
    </ThemeProvider>
  )

  expect(interpolate).toHaveBeenCalledTimes(ROW_COUNT)
  const initialClassNames = getRowClassNames(container)
  expect(initialClassNames).toHaveLength(ROW_COUNT)

  for (const hovered of [3, 8, 17]) {
    rerender(
      <ThemeProvider theme={theme}>
        <Table hovered={hovered} />
      </ThemeProvider>
    )

    expect(interpolate).toHaveBeenCalledTimes(ROW_COUNT)
    expect(getRowClassNames(container)).toEqual(initialClassNames)
  }
})

test('css prop interpolation calls stay bounded when unchanged elements rerender', () => {
  const interpolate = jest.fn(currentTheme => ({ color: currentTheme.accent }))

  function Row({ id }) {
    return <div css={interpolate} data-row-id={id} />
  }

  function Table() {
    return (
      <div role="rowgroup">
        {rows.map(row => (
          <Row key={row.id} id={row.id} />
        ))}
      </div>
    )
  }

  const { container, rerender } = render(
    <ThemeProvider theme={theme}>
      <Table />
    </ThemeProvider>
  )

  expect(interpolate).toHaveBeenCalledTimes(ROW_COUNT)
  const initialClassNames = getRowClassNames(container)
  expect(initialClassNames).toHaveLength(ROW_COUNT)

  for (let renderIndex = 0; renderIndex < 3; renderIndex++) {
    rerender(
      <ThemeProvider theme={theme}>
        <Table />
      </ThemeProvider>
    )

    expect(interpolate).toHaveBeenCalledTimes(ROW_COUNT)
    expect(getRowClassNames(container)).toEqual(initialClassNames)
  }
})

test('style prop changes invalidate the cached styled serialization', () => {
  const interpolate = jest.fn(({ color }) => color)
  const Row = styled.div`
    color: ${interpolate};
  `
  const colors = rows.map(row => row.color)

  function Table({ currentColors }) {
    return (
      <div>
        {rows.map((row, index) => (
          <Row key={row.id} color={currentColors[index]} data-row-id={row.id} />
        ))}
      </div>
    )
  }

  const { container, rerender } = render(
    <ThemeProvider theme={theme}>
      <Table currentColors={colors} />
    </ThemeProvider>
  )

  expect(interpolate).toHaveBeenCalledTimes(ROW_COUNT)
  const initialClassNames = getRowClassNames(container)

  rerender(
    <ThemeProvider theme={theme}>
      <Table currentColors={colors} />
    </ThemeProvider>
  )
  expect(interpolate).toHaveBeenCalledTimes(ROW_COUNT)
  expect(getRowClassNames(container)).toEqual(initialClassNames)

  const changedColors = colors.slice()
  changedColors[0] = 'rgb(255, 0, 0)'
  rerender(
    <ThemeProvider theme={theme}>
      <Table currentColors={changedColors} />
    </ThemeProvider>
  )

  expect(interpolate).toHaveBeenCalledTimes(ROW_COUNT + 1)
  const updatedClassNames = getRowClassNames(container)
  expect(updatedClassNames[0]).not.toBe(initialClassNames[0])
  expect(updatedClassNames.slice(1)).toEqual(initialClassNames.slice(1))
})
