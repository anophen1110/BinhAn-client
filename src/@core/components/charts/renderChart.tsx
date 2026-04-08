// import CardStyle1 from "@src/views/report/report-dashboard/card/card-style-1"
import * as Chart from "@components/charts"
import { Card } from "reactstrap"
import { numericFormatter } from "react-number-format"
import { GridComponent } from "es-grid-template"
import { convertToColumns } from "./hook"

type Data = {
  category?: string,
  [key: string]: any
}


export const renderContent = (item: any, rowHeight: number) => {


  if (item.type === 'Card') {
    return (


      <></>
      // <CardStyle1
      //   // value={item.setting.data ?? 0}
      //   // value={10}
      //   series={item.setting.series}
      //   title={item.setting.title}
      //   subtitle={item.setting.subtitle}
      //   // unit={item.setting.unit}
      //   reverse={item.setting.reverse}
      //   prefix={item.setting.prefix}
      //   suffix={item.setting.suffix}
      //   decimalSeparator={item.setting.decimalSeparator}
      //   thousandSeparator={item.setting.thousandSeparator}
      // />


    )
  }

  if (item.type === 'CardStyle2') {
    return (


      <Card className={'h-100 px-75 py-75'}>


      </Card>


    )
  }

  if (item.type === 'CircularProgress') {

    return (

      <Card className={'h-100 px-75 py-75'}>

        <Chart.CircularProgress
          title={item.setting.title}
          data={item.setting.data ?? 0}
          colors={item.setting.colors}
        // height={100}
        />


      </Card>
    )

  }

  if (item.type === 'CircularGauge') {

    return (

      <Card className={'h-100 px-75 py-75'}>

        <Chart.CircularGauge<Data>
          chartId={item.i}

          series={item.setting.series}
          categoryKey={(item.setting.categoryKey ?? '' as keyof Data)}
          columns={item.setting.columns ?? []}
          showTooltip={item.setting.showTooltip}


          // theme
          title={item.setting.title}
          subtitle={item.setting.subtitle}
          colors={item.setting.colors ?? []}
          background={item.setting.backgroundColor}
          fontFamily={item.setting.fontFamily}
          theme={item.setting.theme}
          textColor={item.setting.textColor}

          // dataLabels
          showDataLabels={item.setting.showDataLabels}
          dataLabelsOffsetY={item.setting.dataLabelsOffsetY}
          dataLabelsOffsetX={item.setting.dataLabelsOffsetX}
          dataLabelsFontSize={item.setting.dataLabelsFontSize}
          dataLabelsFontWeight={item.setting.dataLabelsFontWeight}
          dataLabelsColors={item.setting.dataLabelsColors}
          enableDataLabelsBackground={item.setting.enableDataLabelsBackground}
          dataLabelsBgBorderColor={item.setting.dataLabelsBgBorderColor}
          dataLabelsBgBorderRadius={item.setting.dataLabelsBgBorderRadius}
          dataLabelsBgBorderWidth={item.setting.dataLabelsBgBorderWidth}
          dataLabelsBgOpacity={item.setting.dataLabelsBgOpacity}
          dataLabelsBgForeColor={item.setting.dataLabelsBgForeColor}
          dataLabelsBgPadding={item.setting.dataLabelsBgPadding}
          dataLabelsFormatter={item.setting.dataLabelsFormatter}

          // Legend

          showLegend={item.setting.showLegend}
          legendPosition={item.setting.legendPosition}
          legendFontSize={item.setting.legendFontSize}
          legendFontWeight={item.setting.legendFontWeight}
          showLegendForSingleSeries={item.setting.showLegendForSingleSeries}


          // chart Option
          hollowSize={item.setting.hollowSize}
          inverseOrder={item.setting.inverseOrder}
          donutOffsetX={item.setting.donutOffsetX}
          donutOffsetY={item.setting.donutOffsetY}
          endAngle={item.setting.endAngle}
          startAngle={item.setting.startAngle}

          showValue={item.setting.showValue}
          valueColor={item.setting.valueColor}
          valueOffsetY={item.setting.valueOffsetY}
          valueFontSize={item.setting.valueFontSize}
          valueFontWeight={item.setting.valueFontWeight}

          showTotal={item.setting.showTotal}
          totalLabel={item.setting.totalLabel}
          totalFontSize={item.setting.totalFontSize}
          totalFontWeight={item.setting.totalFontWeight}
          totalColor={item.setting.totalColor}


          showName={item.setting.showName}
          nameColor={item.setting.nameColor}
          nameFontSize={item.setting.nameFontSize}
          nameFontWeight={item.setting.nameFontWeight}
          nameOffsetY={item.setting.nameOffsetY}


        />


      </Card>
    )

  }


  if (item.type === 'Column') {
    return (


      <Card className={'h-100 px-75 py-75'}>


        <Chart.ApexChartColumn<Data>
          chartId={item.i}
          series={item.setting.series}
          categoryKey={(item.setting.categoryKey ?? '' as keyof Data)}
          columns={item.setting.columns ?? []}
          xAxisType={item.setting.xAxisType}
          showTooltip={item.setting.showTooltip}


          // theme
          title={item.setting.title}
          subtitle={item.setting.subtitle}
          colors={item.setting.colors ?? []}
          background={item.setting.backgroundColor}
          fontFamily={item.setting.fontFamily}
          theme={item.setting.theme}
          textColor={item.setting.textColor}

          // y-axis
          yAxis={item.setting.yAxis}

          // Y-Axis
          // xaxis label
          showXaxis={item.setting.showXaxis}
          xAxisPosition={item.setting.xAxisPosition}
          xAxisLabelColor={item.setting.xAxisLabelColor}
          xAxisLabelFontSize={item.setting.xAxisLabelFontSize}
          xAxisLabelFontWeight={item.setting.xAxisLabelFontWeight}
          xAxisLabelStrim={item.setting.xAxisLabelStrim}
          // xaxis title
          xAxisTitleColor={item.setting.xAxisTitleColor}
          xAxisTitleFontSize={item.setting.xAxisTitleFontSize}
          xAxisTitleFontWeight={item.setting.xAxisTitleFontWeight}
          xAxisTitleText={item.setting.xAxisTitleText}

          // xaxis ticks
          showXaxisTicks={item.setting.showXaxisTicks}
          xAxisTicksColor={item.setting.xAxisTicksColor}
          xAxisTicksHeight={item.setting.xAxisTicksHeight}

          // xaxis border
          showXaxisBorder={item.setting.showXaxisBorder}
          xAxisBorderColor={item.setting.xAxisBorderColor}
          xAxisBorderHeight={item.setting.xAxisBorderHeight}

          // grid

          gridColor={item.setting.gridColor}
          gridColumnColor={item.setting.gridColumnColor}
          gridColumnOpacity={item.setting.gridColumnOpacity}
          gridPosition={item.setting.gridPosition}
          gridRowColor={item.setting.gridRowColor}
          gridRowOpacity={item.setting.gridRowOpacity}
          showGrid={item.setting.showGrid}
          showGridXaxis={item.setting.showGridXaxis}
          showGridYaxis={item.setting.showGridYaxis}
          gridLineDash={item.setting.gridLineDash}

          // dataLabels
          showDataLabels={item.setting.showDataLabels}
          dataLabelsOffsetY={item.setting.dataLabelsOffsetY}
          dataLabelsOffsetX={item.setting.dataLabelsOffsetX}
          dataLabelsFontSize={item.setting.dataLabelsFontSize}
          dataLabelsFontWeight={item.setting.dataLabelsFontWeight}
          dataLabelsColors={item.setting.dataLabelsColors}
          enableDataLabelsBackground={item.setting.enableDataLabelsBackground}
          dataLabelsBgBorderColor={item.setting.dataLabelsBgBorderColor}
          dataLabelsBgBorderRadius={item.setting.dataLabelsBgBorderRadius}
          dataLabelsBgBorderWidth={item.setting.dataLabelsBgBorderWidth}
          dataLabelsBgOpacity={item.setting.dataLabelsBgOpacity}
          dataLabelsBgForeColor={item.setting.dataLabelsBgForeColor}
          dataLabelsBgPadding={item.setting.dataLabelsBgPadding}
          dataLabelsFormatter={item.setting.dataLabelsFormatter}

          // Legend

          showLegend={item.setting.showLegend}
          legendPosition={item.setting.legendPosition}
          legendFontSize={item.setting.legendFontSize}
          legendFontWeight={item.setting.legendFontWeight}
          showLegendForSingleSeries={item.setting.showLegendForSingleSeries}


          // chart Option
          columnDistributed={item.setting.columnDistributed}
          borderRadiusApplication={item.setting.borderRadiusApplication}
          columnBorderRadius={item.setting.columnBorderRadius}
          columnWidth={item.setting.columnWidth}
          dataLabelsPosition={item.setting.dataLabelsPosition}
        />
      </Card>

    )
  }

  if (item.type === 'StackColumn') {
    return (


      <Card className={'h-100 px-75 py-75'}>
        <Chart.ApexChartStackColumn<Data>
          chartId={item.i}
          series={item.setting.series}
          categoryKey={(item.setting.categoryKey ?? '' as keyof Data)}
          columns={item.setting.columns ?? []}
          xAxisType={item.setting.xAxisType}
          showTooltip={item.setting.showTooltip}


          // theme
          title={item.setting.title}
          subtitle={item.setting.subtitle}
          colors={item.setting.colors ?? []}
          background={item.setting.backgroundColor}
          fontFamily={item.setting.fontFamily}
          theme={item.setting.theme}
          textColor={item.setting.textColor}

          // y-axis
          yAxis={item.setting.yAxis}

          // Y-Axis
          // xaxis label
          showXaxis={item.setting.showXaxis}
          xAxisPosition={item.setting.xAxisPosition}
          xAxisLabelColor={item.setting.xAxisLabelColor}
          xAxisLabelFontSize={item.setting.xAxisLabelFontSize}
          xAxisLabelFontWeight={item.setting.xAxisLabelFontWeight}
          xAxisLabelStrim={item.setting.xAxisLabelStrim}
          // xaxis title
          xAxisTitleColor={item.setting.xAxisTitleColor}
          xAxisTitleFontSize={item.setting.xAxisTitleFontSize}
          xAxisTitleFontWeight={item.setting.xAxisTitleFontWeight}
          xAxisTitleText={item.setting.xAxisTitleText}

          // xaxis ticks
          showXaxisTicks={item.setting.showXaxisTicks}
          xAxisTicksColor={item.setting.xAxisTicksColor}
          xAxisTicksHeight={item.setting.xAxisTicksHeight}

          // xaxis border
          showXaxisBorder={item.setting.showXaxisBorder}
          xAxisBorderColor={item.setting.xAxisBorderColor}
          xAxisBorderHeight={item.setting.xAxisBorderHeight}

          // grid

          gridColor={item.setting.gridColor}
          gridColumnColor={item.setting.gridColumnColor}
          gridColumnOpacity={item.setting.gridColumnOpacity}
          gridPosition={item.setting.gridPosition}
          gridRowColor={item.setting.gridRowColor}
          gridRowOpacity={item.setting.gridRowOpacity}
          showGrid={item.setting.showGrid}
          showGridXaxis={item.setting.showGridXaxis}
          showGridYaxis={item.setting.showGridYaxis}
          gridLineDash={item.setting.gridLineDash}

          // dataLabels
          showDataLabels={item.setting.showDataLabels}
          dataLabelsOffsetY={item.setting.dataLabelsOffsetY}
          dataLabelsOffsetX={item.setting.dataLabelsOffsetX}
          dataLabelsFontSize={item.setting.dataLabelsFontSize}
          dataLabelsFontWeight={item.setting.dataLabelsFontWeight}
          dataLabelsColors={item.setting.dataLabelsColors}
          enableDataLabelsBackground={item.setting.enableDataLabelsBackground}
          dataLabelsBgBorderColor={item.setting.dataLabelsBgBorderColor}
          dataLabelsBgBorderRadius={item.setting.dataLabelsBgBorderRadius}
          dataLabelsBgBorderWidth={item.setting.dataLabelsBgBorderWidth}
          dataLabelsBgOpacity={item.setting.dataLabelsBgOpacity}
          dataLabelsBgForeColor={item.setting.dataLabelsBgForeColor}
          dataLabelsBgPadding={item.setting.dataLabelsBgPadding}
          dataLabelsFormatter={item.setting.dataLabelsFormatter}

          // Legend

          showLegend={item.setting.showLegend}
          legendPosition={item.setting.legendPosition}
          legendFontSize={item.setting.legendFontSize}
          legendFontWeight={item.setting.legendFontWeight}
          showLegendForSingleSeries={item.setting.showLegendForSingleSeries}


          // chart Option
          columnDistributed={item.setting.columnDistributed}
          borderRadiusApplication={item.setting.borderRadiusApplication}
          columnBorderRadius={item.setting.columnBorderRadius}
          columnWidth={item.setting.columnWidth}
        />
      </Card>

    )
  }

  if (item.type === 'ApexChart100StackedColumn') {
    return (


      <Card className={'h-100 px-75 py-75'}>


        <Chart.ApexChart100StackedColumn<Data>
          chartId={item.i}
          series={item.setting.series}
          categoryKey={(item.setting.categoryKey ?? '' as keyof Data)}
          columns={item.setting.columns ?? []}
          xAxisType={item.setting.xAxisType}
          showTooltip={item.setting.showTooltip}


          // theme
          title={item.setting.title}
          subtitle={item.setting.subtitle}
          colors={item.setting.colors ?? []}
          background={item.setting.backgroundColor}
          fontFamily={item.setting.fontFamily}
          theme={item.setting.theme}
          textColor={item.setting.textColor}

          // y-axis
          yAxis={item.setting.yAxis}

          // Y-Axis
          // xaxis label
          showXaxis={item.setting.showXaxis}
          xAxisPosition={item.setting.xAxisPosition}
          xAxisLabelColor={item.setting.xAxisLabelColor}
          xAxisLabelFontSize={item.setting.xAxisLabelFontSize}
          xAxisLabelFontWeight={item.setting.xAxisLabelFontWeight}
          xAxisLabelStrim={item.setting.xAxisLabelStrim}
          // xaxis title
          xAxisTitleColor={item.setting.xAxisTitleColor}
          xAxisTitleFontSize={item.setting.xAxisTitleFontSize}
          xAxisTitleFontWeight={item.setting.xAxisTitleFontWeight}
          xAxisTitleText={item.setting.xAxisTitleText}

          // xaxis ticks
          showXaxisTicks={item.setting.showXaxisTicks}
          xAxisTicksColor={item.setting.xAxisTicksColor}
          xAxisTicksHeight={item.setting.xAxisTicksHeight}

          // xaxis border
          showXaxisBorder={item.setting.showXaxisBorder}
          xAxisBorderColor={item.setting.xAxisBorderColor}
          xAxisBorderHeight={item.setting.xAxisBorderHeight}

          // grid

          gridColor={item.setting.gridColor}
          gridColumnColor={item.setting.gridColumnColor}
          gridColumnOpacity={item.setting.gridColumnOpacity}
          gridPosition={item.setting.gridPosition}
          gridRowColor={item.setting.gridRowColor}
          gridRowOpacity={item.setting.gridRowOpacity}
          showGrid={item.setting.showGrid}
          showGridXaxis={item.setting.showGridXaxis}
          showGridYaxis={item.setting.showGridYaxis}
          gridLineDash={item.setting.gridLineDash}

          // dataLabels
          showDataLabels={item.setting.showDataLabels}
          dataLabelsOffsetY={item.setting.dataLabelsOffsetY}
          dataLabelsOffsetX={item.setting.dataLabelsOffsetX}
          dataLabelsFontSize={item.setting.dataLabelsFontSize}
          dataLabelsFontWeight={item.setting.dataLabelsFontWeight}
          dataLabelsColors={item.setting.dataLabelsColors}
          enableDataLabelsBackground={item.setting.enableDataLabelsBackground}
          dataLabelsBgBorderColor={item.setting.dataLabelsBgBorderColor}
          dataLabelsBgBorderRadius={item.setting.dataLabelsBgBorderRadius}
          dataLabelsBgBorderWidth={item.setting.dataLabelsBgBorderWidth}
          dataLabelsBgOpacity={item.setting.dataLabelsBgOpacity}
          dataLabelsBgForeColor={item.setting.dataLabelsBgForeColor}
          dataLabelsBgPadding={item.setting.dataLabelsBgPadding}
          dataLabelsFormatter={item.setting.dataLabelsFormatter}

          // Legend

          showLegend={item.setting.showLegend}
          legendPosition={item.setting.legendPosition}
          legendFontSize={item.setting.legendFontSize}
          legendFontWeight={item.setting.legendFontWeight}
          showLegendForSingleSeries={item.setting.showLegendForSingleSeries}


          // chart Option
          columnDistributed={item.setting.columnDistributed}
          borderRadiusApplication={item.setting.borderRadiusApplication}
          columnBorderRadius={item.setting.columnBorderRadius}
          columnWidth={item.setting.columnWidth}
        />
      </Card>

    )
  }

  if (item.type === 'ApexChartPie') {
    return (


      <Card className={'h-100 px-75 py-75'}>

        <Chart.ApexChartPie<Data>
          chartId={item.i}
          series={item.setting.series}
          categoryKey={(item.setting.categoryKey ?? '' as keyof Data)}
          columns={item.setting.columns ?? []}
          showTooltip={item.setting.showTooltip}


          // theme
          title={item.setting.title}
          subtitle={item.setting.subtitle}
          colors={item.setting.colors ?? []}
          background={item.setting.backgroundColor}
          fontFamily={item.setting.fontFamily}
          theme={item.setting.theme}
          textColor={item.setting.textColor}

          // dataLabels
          showDataLabels={item.setting.showDataLabels}
          dataLabelsOffsetY={item.setting.dataLabelsOffsetY}
          dataLabelsOffsetX={item.setting.dataLabelsOffsetX}
          dataLabelsFontSize={item.setting.dataLabelsFontSize}
          dataLabelsFontWeight={item.setting.dataLabelsFontWeight}
          dataLabelsColors={item.setting.dataLabelsColors}
          enableDataLabelsBackground={item.setting.enableDataLabelsBackground}
          dataLabelsBgBorderColor={item.setting.dataLabelsBgBorderColor}
          dataLabelsBgBorderRadius={item.setting.dataLabelsBgBorderRadius}
          dataLabelsBgBorderWidth={item.setting.dataLabelsBgBorderWidth}
          dataLabelsBgOpacity={item.setting.dataLabelsBgOpacity}
          dataLabelsBgForeColor={item.setting.dataLabelsBgForeColor}
          dataLabelsBgPadding={item.setting.dataLabelsBgPadding}
          dataLabelsFormatter={item.setting.dataLabelsFormatter}

          // Legend

          showLegend={item.setting.showLegend}
          legendPosition={item.setting.legendPosition}
          legendFontSize={item.setting.legendFontSize}
          legendFontWeight={item.setting.legendFontWeight}
          showLegendForSingleSeries={item.setting.showLegendForSingleSeries}


          // chart Option
          // donutSize={item.setting.donutSize}
          customScale={item.setting.customScale}
          donutOffsetX={item.setting.donutOffsetX}
          donutOffsetY={item.setting.donutOffsetY}
          endAngle={item.setting.endAngle}
          startAngle={item.setting.startAngle}
          dataLabelsOffset={item.setting.dataLabelsOffset}
        />
      </Card>

    )
  }

  if (item.type === 'ApexChartDonut') {
    return (


      <Card className={'h-100 px-75 py-75'}>

        <Chart.ApexChartDonut<Data>
          chartId={item.i}
          series={item.setting.series}
          categoryKey={(item.setting.categoryKey ?? '' as keyof Data)}
          columns={item.setting.columns ?? []}
          showTooltip={item.setting.showTooltip}


          // theme
          title={item.setting.title}
          subtitle={item.setting.subtitle}
          colors={item.setting.colors ?? []}
          background={item.setting.backgroundColor}
          fontFamily={item.setting.fontFamily}
          theme={item.setting.theme}
          textColor={item.setting.textColor}

          // dataLabels
          showDataLabels={item.setting.showDataLabels}
          dataLabelsOffsetY={item.setting.dataLabelsOffsetY}
          dataLabelsOffsetX={item.setting.dataLabelsOffsetX}
          dataLabelsFontSize={item.setting.dataLabelsFontSize}
          dataLabelsFontWeight={item.setting.dataLabelsFontWeight}
          dataLabelsColors={item.setting.dataLabelsColors}
          enableDataLabelsBackground={item.setting.enableDataLabelsBackground}
          dataLabelsBgBorderColor={item.setting.dataLabelsBgBorderColor}
          dataLabelsBgBorderRadius={item.setting.dataLabelsBgBorderRadius}
          dataLabelsBgBorderWidth={item.setting.dataLabelsBgBorderWidth}
          dataLabelsBgOpacity={item.setting.dataLabelsBgOpacity}
          dataLabelsBgForeColor={item.setting.dataLabelsBgForeColor}
          dataLabelsBgPadding={item.setting.dataLabelsBgPadding}
          dataLabelsFormatter={item.setting.dataLabelsFormatter}

          // Legend

          showLegend={item.setting.showLegend}
          legendPosition={item.setting.legendPosition}
          legendFontSize={item.setting.legendFontSize}
          legendFontWeight={item.setting.legendFontWeight}
          showLegendForSingleSeries={item.setting.showLegendForSingleSeries}


          // chart Option
          donutSize={item.setting.donutSize}
          customScale={item.setting.customScale}
          donutOffsetX={item.setting.donutOffsetX}
          donutOffsetY={item.setting.donutOffsetY}
          endAngle={item.setting.endAngle}
          startAngle={item.setting.startAngle}

        />
      </Card>

    )
  }

  if (item.type === 'ApexChartBar') {
    return (

      <Card className={'h-100 px-75 py-75'}>
        <Chart.ApexChartBar<Data>
          chartId={item.i}
          series={item.setting.series ?? []}
          categoryKey={(item.setting.categoryKey ?? '' as keyof Data)}
          columns={item.setting.columns ?? []}


          // theme
          title={item.setting.title}
          subtitle={item.setting.subtitle}
          colors={item.setting.colors ?? []}
          background={item.setting.backgroundColor}
          fontFamily={item.setting.fontFamily}
          theme={item.setting.theme}
          textColor={item.setting.textColor}

          // y-axis
          yAxis={item.setting.yAxis}

          // Y-Axis
          // xaxis label
          showXaxis={item.setting.showXaxis}
          xAxisStepSize={item.setting.xAxisStepSize}

          xAxisPosition={item.setting.xAxisPosition}
          xAxisLabelColor={item.setting.xAxisLabelColor}
          xAxisLabelFontSize={item.setting.xAxisLabelFontSize}
          xAxisLabelFontWeight={item.setting.xAxisLabelFontWeight}
          xAxisLabelStrim={item.setting.xAxisLabelStrim}
          // xaxis title
          xAxisTitleColor={item.setting.xAxisTitleColor}
          xAxisTitleFontSize={item.setting.xAxisTitleFontSize}
          xAxisTitleFontWeight={item.setting.xAxisTitleFontWeight}
          xAxisTitleText={item.setting.xAxisTitleText}

          // xaxis ticks
          showXaxisTicks={item.setting.showXaxisTicks}
          xAxisTicksColor={item.setting.xAxisTicksColor}
          xAxisTicksHeight={item.setting.xAxisTicksHeight}

          // xaxis border
          showXaxisBorder={item.setting.showXaxisBorder}
          xAxisBorderColor={item.setting.xAxisBorderColor}
          xAxisBorderHeight={item.setting.xAxisBorderHeight}

          // grid

          gridColor={item.setting.gridColor}
          gridColumnColor={item.setting.gridColumnColor}
          gridColumnOpacity={item.setting.gridColumnOpacity}
          gridPosition={item.setting.gridPosition}
          gridRowColor={item.setting.gridRowColor}
          gridRowOpacity={item.setting.gridRowOpacity}
          showGrid={item.setting.showGrid}
          showGridXaxis={item.setting.showGridXaxis}
          showGridYaxis={item.setting.showGridYaxis}
          gridLineDash={item.setting.gridLineDash}

          // dataLabels
          showDataLabels={item.setting.showDataLabels}
          dataLabelsOffsetY={item.setting.dataLabelsOffsetY}
          dataLabelsOffsetX={item.setting.dataLabelsOffsetX}
          dataLabelsFontSize={item.setting.dataLabelsFontSize}
          dataLabelsFontWeight={item.setting.dataLabelsFontWeight}
          dataLabelsColors={item.setting.dataLabelsColors}
          enableDataLabelsBackground={item.setting.enableDataLabelsBackground}
          dataLabelsBgBorderColor={item.setting.dataLabelsBgBorderColor}
          dataLabelsBgBorderRadius={item.setting.dataLabelsBgBorderRadius}
          dataLabelsBgBorderWidth={item.setting.dataLabelsBgBorderWidth}
          dataLabelsBgOpacity={item.setting.dataLabelsBgOpacity}
          dataLabelsBgForeColor={item.setting.dataLabelsBgForeColor}
          dataLabelsBgPadding={item.setting.dataLabelsBgPadding}
          dataLabelsFormatter={item.setting.dataLabelsFormatter}

          // Legend

          showLegend={item.setting.showLegend}
          legendPosition={item.setting.legendPosition}
          legendFontSize={item.setting.legendFontSize}
          legendFontWeight={item.setting.legendFontWeight}
          showLegendForSingleSeries={item.setting.showLegendForSingleSeries}


          // chart Option
          columnDistributed={item.setting.columnDistributed}
          borderRadiusApplication={item.setting.borderRadiusApplication}
          columnBorderRadius={item.setting.columnBorderRadius}
          barHeight={item.setting.barHeight}
          stacked={item.setting.stacked}


        />
      </Card>

    )
  }


  if (item.type === 'StackBar') {
    return (

      <Card className={'h-100 px-75 py-75'}>
        <Chart.ApexChartStackBar<Data>
          chartId={item.i}
          series={item.setting.series ?? []}
          categoryKey={(item.setting.categoryKey ?? '' as keyof Data)}
          columns={item.setting.columns ?? []}


          // theme
          title={item.setting.title}
          subtitle={item.setting.subtitle}
          colors={item.setting.colors ?? []}
          background={item.setting.backgroundColor}
          fontFamily={item.setting.fontFamily}
          theme={item.setting.theme}
          textColor={item.setting.textColor}

          // y-axis
          yAxis={item.setting.yAxis}

          // Y-Axis
          // xaxis label
          showXaxis={item.setting.showXaxis}
          xAxisPosition={item.setting.xAxisPosition}
          xAxisLabelColor={item.setting.xAxisLabelColor}
          xAxisLabelFontSize={item.setting.xAxisLabelFontSize}
          xAxisLabelFontWeight={item.setting.xAxisLabelFontWeight}
          xAxisLabelStrim={item.setting.xAxisLabelStrim}
          // xaxis title
          xAxisTitleColor={item.setting.xAxisTitleColor}
          xAxisTitleFontSize={item.setting.xAxisTitleFontSize}
          xAxisTitleFontWeight={item.setting.xAxisTitleFontWeight}
          xAxisTitleText={item.setting.xAxisTitleText}

          // xaxis ticks
          showXaxisTicks={item.setting.showXaxisTicks}
          xAxisTicksColor={item.setting.xAxisTicksColor}
          xAxisTicksHeight={item.setting.xAxisTicksHeight}

          // xaxis border
          showXaxisBorder={item.setting.showXaxisBorder}
          xAxisBorderColor={item.setting.xAxisBorderColor}
          xAxisBorderHeight={item.setting.xAxisBorderHeight}

          // grid

          gridColor={item.setting.gridColor}
          gridColumnColor={item.setting.gridColumnColor}
          gridColumnOpacity={item.setting.gridColumnOpacity}
          gridPosition={item.setting.gridPosition}
          gridRowColor={item.setting.gridRowColor}
          gridRowOpacity={item.setting.gridRowOpacity}
          showGrid={item.setting.showGrid}
          showGridXaxis={item.setting.showGridXaxis}
          showGridYaxis={item.setting.showGridYaxis}
          gridLineDash={item.setting.gridLineDash}

          // dataLabels
          showDataLabels={item.setting.showDataLabels}
          dataLabelsOffsetY={item.setting.dataLabelsOffsetY}
          dataLabelsOffsetX={item.setting.dataLabelsOffsetX}
          dataLabelsFontSize={item.setting.dataLabelsFontSize}
          dataLabelsFontWeight={item.setting.dataLabelsFontWeight}
          dataLabelsColors={item.setting.dataLabelsColors}
          enableDataLabelsBackground={item.setting.enableDataLabelsBackground}
          dataLabelsBgBorderColor={item.setting.dataLabelsBgBorderColor}
          dataLabelsBgBorderRadius={item.setting.dataLabelsBgBorderRadius}
          dataLabelsBgBorderWidth={item.setting.dataLabelsBgBorderWidth}
          dataLabelsBgOpacity={item.setting.dataLabelsBgOpacity}
          dataLabelsBgForeColor={item.setting.dataLabelsBgForeColor}
          dataLabelsBgPadding={item.setting.dataLabelsBgPadding}
          dataLabelsFormatter={item.setting.dataLabelsFormatter}

          // Legend

          showLegend={item.setting.showLegend}
          legendPosition={item.setting.legendPosition}
          legendFontSize={item.setting.legendFontSize}
          legendFontWeight={item.setting.legendFontWeight}
          showLegendForSingleSeries={item.setting.showLegendForSingleSeries}


          // chart Option
          columnDistributed={item.setting.columnDistributed}
          borderRadiusApplication={item.setting.borderRadiusApplication}
          columnBorderRadius={item.setting.columnBorderRadius}
          barHeight={item.setting.barHeight}
          stacked={item.setting.stacked}


        />
      </Card>

    )
  }


  if (item.type === 'ApexChart100StackedBar') {
    return (

      <Card className={'h-100 px-75 py-75'}>
        <Chart.ApexChart100StackedBar<Data>
          chartId={item.i}
          series={item.setting.series ?? []}
          categoryKey={(item.setting.categoryKey ?? '' as keyof Data)}
          columns={item.setting.columns ?? []}


          // theme
          title={item.setting.title}
          subtitle={item.setting.subtitle}
          colors={item.setting.colors ?? []}
          background={item.setting.backgroundColor}
          fontFamily={item.setting.fontFamily}
          theme={item.setting.theme}
          textColor={item.setting.textColor}

          // y-axis
          yAxis={item.setting.yAxis}

          // Y-Axis
          // xaxis label
          showXaxis={item.setting.showXaxis}
          xAxisPosition={item.setting.xAxisPosition}
          xAxisLabelColor={item.setting.xAxisLabelColor}
          xAxisLabelFontSize={item.setting.xAxisLabelFontSize}
          xAxisLabelFontWeight={item.setting.xAxisLabelFontWeight}
          xAxisLabelStrim={item.setting.xAxisLabelStrim}
          // xaxis title
          xAxisTitleColor={item.setting.xAxisTitleColor}
          xAxisTitleFontSize={item.setting.xAxisTitleFontSize}
          xAxisTitleFontWeight={item.setting.xAxisTitleFontWeight}
          xAxisTitleText={item.setting.xAxisTitleText}

          // xaxis ticks
          showXaxisTicks={item.setting.showXaxisTicks}
          xAxisTicksColor={item.setting.xAxisTicksColor}
          xAxisTicksHeight={item.setting.xAxisTicksHeight}

          // xaxis border
          showXaxisBorder={item.setting.showXaxisBorder}
          xAxisBorderColor={item.setting.xAxisBorderColor}
          xAxisBorderHeight={item.setting.xAxisBorderHeight}

          // grid

          gridColor={item.setting.gridColor}
          gridColumnColor={item.setting.gridColumnColor}
          gridColumnOpacity={item.setting.gridColumnOpacity}
          gridPosition={item.setting.gridPosition}
          gridRowColor={item.setting.gridRowColor}
          gridRowOpacity={item.setting.gridRowOpacity}
          showGrid={item.setting.showGrid}
          showGridXaxis={item.setting.showGridXaxis}
          showGridYaxis={item.setting.showGridYaxis}
          gridLineDash={item.setting.gridLineDash}

          // dataLabels
          showDataLabels={item.setting.showDataLabels}
          dataLabelsOffsetY={item.setting.dataLabelsOffsetY}
          dataLabelsOffsetX={item.setting.dataLabelsOffsetX}
          dataLabelsFontSize={item.setting.dataLabelsFontSize}
          dataLabelsFontWeight={item.setting.dataLabelsFontWeight}
          dataLabelsColors={item.setting.dataLabelsColors}
          enableDataLabelsBackground={item.setting.enableDataLabelsBackground}
          dataLabelsBgBorderColor={item.setting.dataLabelsBgBorderColor}
          dataLabelsBgBorderRadius={item.setting.dataLabelsBgBorderRadius}
          dataLabelsBgBorderWidth={item.setting.dataLabelsBgBorderWidth}
          dataLabelsBgOpacity={item.setting.dataLabelsBgOpacity}
          dataLabelsBgForeColor={item.setting.dataLabelsBgForeColor}
          dataLabelsBgPadding={item.setting.dataLabelsBgPadding}
          dataLabelsFormatter={item.setting.dataLabelsFormatter}

          // Legend

          showLegend={item.setting.showLegend}
          legendPosition={item.setting.legendPosition}
          legendFontSize={item.setting.legendFontSize}
          legendFontWeight={item.setting.legendFontWeight}
          showLegendForSingleSeries={item.setting.showLegendForSingleSeries}


          // chart Option
          columnDistributed={item.setting.columnDistributed}
          borderRadiusApplication={item.setting.borderRadiusApplication}
          columnBorderRadius={item.setting.columnBorderRadius}
          barHeight={item.setting.barHeight}
          stacked={item.setting.stacked}


        />
      </Card>

    )
  }

  if (item.type === 'Line') {
    return (

      <Card className={'h-100 px-75 py-75'}>
        <Chart.Line<Data>
          chartId={item.i}
          series={item.setting.series}
          categoryKey={(item.setting.categoryKey ?? '' as keyof Data)}
          columns={item.setting.columns ?? []}
          xAxisType={item.setting.xAxisType}
          showTooltip={item.setting.showTooltip}


          // theme
          title={item.setting.title}
          subtitle={item.setting.subtitle}
          colors={item.setting.colors ?? []}
          background={item.setting.backgroundColor}
          fontFamily={item.setting.fontFamily}
          theme={item.setting.theme}
          textColor={item.setting.textColor}

          // y-axis
          yAxis={item.setting.yAxis}

          // Y-Axis
          // xaxis label
          showXaxis={item.setting.showXaxis}
          xAxisPosition={item.setting.xAxisPosition}
          xAxisLabelColor={item.setting.xAxisLabelColor}
          xAxisLabelFontSize={item.setting.xAxisLabelFontSize}
          xAxisLabelFontWeight={item.setting.xAxisLabelFontWeight}
          xAxisLabelStrim={item.setting.xAxisLabelStrim}
          // xaxis title
          xAxisTitleColor={item.setting.xAxisTitleColor}
          xAxisTitleFontSize={item.setting.xAxisTitleFontSize}
          xAxisTitleFontWeight={item.setting.xAxisTitleFontWeight}
          xAxisTitleText={item.setting.xAxisTitleText}

          // xaxis ticks
          showXaxisTicks={item.setting.showXaxisTicks}
          xAxisTicksColor={item.setting.xAxisTicksColor}
          xAxisTicksHeight={item.setting.xAxisTicksHeight}

          // xaxis border
          showXaxisBorder={item.setting.showXaxisBorder}
          xAxisBorderColor={item.setting.xAxisBorderColor}
          xAxisBorderHeight={item.setting.xAxisBorderHeight}

          // grid

          gridColor={item.setting.gridColor}
          gridColumnColor={item.setting.gridColumnColor}
          gridColumnOpacity={item.setting.gridColumnOpacity}
          gridPosition={item.setting.gridPosition}
          gridRowColor={item.setting.gridRowColor}
          gridRowOpacity={item.setting.gridRowOpacity}
          showGrid={item.setting.showGrid}
          showGridXaxis={item.setting.showGridXaxis}
          showGridYaxis={item.setting.showGridYaxis}
          gridLineDash={item.setting.gridLineDash}

          // dataLabels
          showDataLabels={item.setting.showDataLabels}
          dataLabelsOffsetY={item.setting.dataLabelsOffsetY}
          dataLabelsOffsetX={item.setting.dataLabelsOffsetX}
          dataLabelsFontSize={item.setting.dataLabelsFontSize}
          dataLabelsFontWeight={item.setting.dataLabelsFontWeight}
          dataLabelsColors={item.setting.dataLabelsColors}
          enableDataLabelsBackground={item.setting.enableDataLabelsBackground}
          dataLabelsBgBorderColor={item.setting.dataLabelsBgBorderColor}
          dataLabelsBgBorderRadius={item.setting.dataLabelsBgBorderRadius}
          dataLabelsBgBorderWidth={item.setting.dataLabelsBgBorderWidth}
          dataLabelsBgOpacity={item.setting.dataLabelsBgOpacity}
          dataLabelsBgForeColor={item.setting.dataLabelsBgForeColor}
          dataLabelsBgPadding={item.setting.dataLabelsBgPadding}
          dataLabelsFormatter={item.setting.dataLabelsFormatter}

          // Legend

          showLegend={item.setting.showLegend}
          legendPosition={item.setting.legendPosition}
          legendFontSize={item.setting.legendFontSize}
          legendFontWeight={item.setting.legendFontWeight}
          showLegendForSingleSeries={item.setting.showLegendForSingleSeries}


          // chart Option
          lineStyle={item.setting.lineStyle}
          lineWidth={item.setting.lineWidth}
          lineDashArray={item.setting.lineDashArray}
        />
      </Card>

    )
  }

  if (item.type === 'ApexMixChart') {
    return (

      <Card className={'h-100 px-75 py-75'}>
        <Chart.ApexMixChart
          chartId={item.i}
          columns={item.setting.columns}
          categoryKey={'category'}
          title={item.setting.title}
          subtitle={item.setting.subtitle}
          series={item.setting.series}
          colors={item.setting.colors ?? []}

          background={item.setting.backgroundColor}
          fontFamily={item.setting.fontFamily}
          theme={item.setting.theme}
          textColor={item.setting.textColor}

          // y-axis
          yAxis={item.setting.yAxis}

          // Y-Axis
          // xaxis label
          showXaxis={item.setting.showXaxis}
          // xAxisStepSize={item.setting.xAxisStepSize}
          xAxisPosition={item.setting.xAxisPosition}
          xAxisLabelColor={item.setting.xAxisLabelColor}
          xAxisLabelFontSize={item.setting.xAxisLabelFontSize}
          xAxisLabelFontWeight={item.setting.xAxisLabelFontWeight}
          xAxisLabelStrim={item.setting.xAxisLabelStrim}
          // xaxis title
          xAxisTitleColor={item.setting.xAxisTitleColor}
          xAxisTitleFontSize={item.setting.xAxisTitleFontSize}
          xAxisTitleFontWeight={item.setting.xAxisTitleFontWeight}
          xAxisTitleText={item.setting.xAxisTitleText}

          // xaxis ticks
          showXaxisTicks={item.setting.showXaxisTicks}
          xAxisTicksColor={item.setting.xAxisTicksColor}
          xAxisTicksHeight={item.setting.xAxisTicksHeight}

          // xaxis border
          showXaxisBorder={item.setting.showXaxisBorder}
          xAxisBorderColor={item.setting.xAxisBorderColor}
          xAxisBorderHeight={item.setting.xAxisBorderHeight}

          // grid

          gridColor={item.setting.gridColor}
          gridColumnColor={item.setting.gridColumnColor}
          gridColumnOpacity={item.setting.gridColumnOpacity}
          gridPosition={item.setting.gridPosition}
          gridRowColor={item.setting.gridRowColor}
          gridRowOpacity={item.setting.gridRowOpacity}
          showGrid={item.setting.showGrid}
          showGridXaxis={item.setting.showGridXaxis}
          showGridYaxis={item.setting.showGridYaxis}
          gridLineDash={item.setting.gridLineDash}

          // dataLabels
          showDataLabels={item.setting.showDataLabels}
          dataLabelsOffsetY={item.setting.dataLabelsOffsetY}
          dataLabelsOffsetX={item.setting.dataLabelsOffsetX}
          dataLabelsFontSize={item.setting.dataLabelsFontSize}
          dataLabelsFontWeight={item.setting.dataLabelsFontWeight}
          dataLabelsColors={item.setting.dataLabelsColors}
          enableDataLabelsBackground={item.setting.enableDataLabelsBackground}
          dataLabelsBgBorderColor={item.setting.dataLabelsBgBorderColor}
          dataLabelsBgBorderRadius={item.setting.dataLabelsBgBorderRadius}
          dataLabelsBgBorderWidth={item.setting.dataLabelsBgBorderWidth}
          dataLabelsBgOpacity={item.setting.dataLabelsBgOpacity}
          dataLabelsBgForeColor={item.setting.dataLabelsBgForeColor}
          dataLabelsBgPadding={item.setting.dataLabelsBgPadding}
          dataLabelsFormatter={item.setting.dataLabelsFormatter}

          // Legend

          showLegend={item.setting.showLegend}
          legendPosition={item.setting.legendPosition}
          legendFontSize={item.setting.legendFontSize}
          legendFontWeight={item.setting.legendFontWeight}


          strokeType={item.setting.strokeType}

          stacked={item.setting.stacked}

          dataLabelsPosition={item.setting.dataLabelsPosition}


        />
      </Card>

    )
  }

  if (item.type === 'ApexChartArea') {
    return (

      <Card className={'h-100 px-75 py-75'}>
        <Chart.ApexChartArea
          chartId={item.i}

          title={item.setting.title}
          subtitle={item.setting.subtitle}
          data={item.setting.data}
          categories={item.setting.categories ?? []}
          showDataLabels={item.setting.showDataLabels}
          showLegend={item.setting.showLegend}
          legendPosition={item.setting.legendPosition}
          colors={item.setting.colors ?? []}
          showTooltip={item.setting.showTooltip}

          xAxisFormatDate={'DD MMM YYYY'}
          // yStep={500}
          // yAxisLabelFormat={(val) => {
          //   return numericFormatter(val.toString(), { thousandSeparator: '.' })
          // }}
          // dataLabelFormatter={(val) => {
          //   return numericFormatter(val.toString(), { thousandSeparator: '.' })
          // }}

          showGrid={item.setting.showGrid}
          gridColor={item.setting.gridColor}
          gridPosition={item.setting.gridPosition}
          showGridXaxis={item.setting.showGridXaxis}
          showGridYaxis={item.setting.showGridYaxis}
          strokeType={item.setting.strokeType}

          yStep={item.setting.yStep}
        />
      </Card>

    )
  }

  if (item.type === 'SparkLine') {
    return (

      <Card className={'h-100 px-75 py-75'}>
        <Chart.SparkLine
          chartId={item.i}

          title={item.setting.title}
          subtitle={item.setting.subtitle}
          data={item.setting.data}
          categories={item.setting.categories ?? []}
          showDataLabels={item.setting.showDataLabels}
          showLegend={item.setting.showLegend}
          legendPosition={item.setting.legendPosition}
          colors={item.setting.colors ?? []}
          showTooltip={item.setting.showTooltip}

          xAxisFormatDate={'DD MMM YYYY'}
          // yStep={500}
          yAxisLabelFormat={(val) => {
            return numericFormatter(val.toString(), { thousandSeparator: '.' })
          }}
          dataLabelFormatter={(val) => {
            return numericFormatter(val.toString(), { thousandSeparator: '.' })
          }}
        />
      </Card>

    )
  }

  if (item.type === 'ApexChartHeatmap') {

    return (

      <Card className={'h-100 px-75 py-75'}>
        <Chart.ApexChartHeatmap<Data>

          chartId={item.i}
          series={item.setting.series}
          categoryKey={(item.setting.categoryKey ?? '' as keyof Data)}
          columns={item.setting.columns ?? []}
          xAxisType={item.setting.xAxisType}
          showTooltip={item.setting.showTooltip}


          // theme
          title={item.setting.title}
          subtitle={item.setting.subtitle}
          colors={item.setting.colors}
          background={item.setting.backgroundColor}
          fontFamily={item.setting.fontFamily}
          theme={item.setting.theme}
          textColor={item.setting.textColor}

          // y-axis
          yAxis={item.setting.yAxis}

          // Y-Axis
          // xaxis label
          showXaxis={item.setting.showXaxis}
          xAxisPosition={item.setting.xAxisPosition}
          xAxisLabelColor={item.setting.xAxisLabelColor}
          xAxisLabelFontSize={item.setting.xAxisLabelFontSize}
          xAxisLabelFontWeight={item.setting.xAxisLabelFontWeight}
          xAxisLabelStrim={item.setting.xAxisLabelStrim}
          // xaxis title
          xAxisTitleColor={item.setting.xAxisTitleColor}
          xAxisTitleFontSize={item.setting.xAxisTitleFontSize}
          xAxisTitleFontWeight={item.setting.xAxisTitleFontWeight}
          xAxisTitleText={item.setting.xAxisTitleText}

          // xaxis ticks
          showXaxisTicks={item.setting.showXaxisTicks}
          xAxisTicksColor={item.setting.xAxisTicksColor}
          xAxisTicksHeight={item.setting.xAxisTicksHeight}

          // xaxis border
          showXaxisBorder={item.setting.showXaxisBorder}
          xAxisBorderColor={item.setting.xAxisBorderColor}
          xAxisBorderHeight={item.setting.xAxisBorderHeight}

          // grid

          gridColor={item.setting.gridColor}
          gridColumnColor={item.setting.gridColumnColor}
          gridColumnOpacity={item.setting.gridColumnOpacity}
          gridPosition={item.setting.gridPosition}
          gridRowColor={item.setting.gridRowColor}
          gridRowOpacity={item.setting.gridRowOpacity}
          showGrid={item.setting.showGrid}
          showGridXaxis={item.setting.showGridXaxis}
          showGridYaxis={item.setting.showGridYaxis}
          gridLineDash={item.setting.gridLineDash}

          // dataLabels
          showDataLabels={item.setting.showDataLabels}
          dataLabelsOffsetY={item.setting.dataLabelsOffsetY}
          dataLabelsOffsetX={item.setting.dataLabelsOffsetX}
          dataLabelsFontSize={item.setting.dataLabelsFontSize}
          dataLabelsFontWeight={item.setting.dataLabelsFontWeight}
          dataLabelsColors={item.setting.dataLabelsColors}
          enableDataLabelsBackground={item.setting.enableDataLabelsBackground}
          dataLabelsBgBorderColor={item.setting.dataLabelsBgBorderColor}
          dataLabelsBgBorderRadius={item.setting.dataLabelsBgBorderRadius}
          dataLabelsBgBorderWidth={item.setting.dataLabelsBgBorderWidth}
          dataLabelsBgOpacity={item.setting.dataLabelsBgOpacity}
          dataLabelsBgForeColor={item.setting.dataLabelsBgForeColor}
          dataLabelsBgPadding={item.setting.dataLabelsBgPadding}
          dataLabelsFormatter={item.setting.dataLabelsFormatter}

          // Legend

          showLegend={item.setting.showLegend}
          legendPosition={item.setting.legendPosition}
          legendFontSize={item.setting.legendFontSize}
          legendFontWeight={item.setting.legendFontWeight}
          showLegendForSingleSeries={item.setting.showLegendForSingleSeries}


          // chart Option
          cellRadius={item.setting.cellRadius}
          shadeIntensity={item.setting.shadeIntensity}
          enableShades={item.setting.enableShades}
          useFillColorAsStroke={item.setting.useFillColorAsStroke}


        />
      </Card>

    )
  }

  if (item.type === 'ApexChartTreemap') {

    return (

      <Card className={'h-100 px-75 py-75'}>
        <Chart.ApexChartTreemap<Data>
          chartId={item.i}
          series={item.setting.series}
          categoryKey={(item.setting.categoryKey ?? '' as keyof Data)}
          columns={item.setting.columns ?? []}
          xAxisType={item.setting.xAxisType}
          showTooltip={item.setting.showTooltip}


          // theme
          title={item.setting.title}
          subtitle={item.setting.subtitle}
          colors={item.setting.colors}
          background={item.setting.backgroundColor}
          fontFamily={item.setting.fontFamily}
          theme={item.setting.theme}
          textColor={item.setting.textColor}

          // y-axis
          yAxis={item.setting.yAxis}

          // Y-Axis
          // xaxis label
          showXaxis={item.setting.showXaxis}
          xAxisPosition={item.setting.xAxisPosition}
          xAxisLabelColor={item.setting.xAxisLabelColor}
          xAxisLabelFontSize={item.setting.xAxisLabelFontSize}
          xAxisLabelFontWeight={item.setting.xAxisLabelFontWeight}
          xAxisLabelStrim={item.setting.xAxisLabelStrim}
          // xaxis title
          xAxisTitleColor={item.setting.xAxisTitleColor}
          xAxisTitleFontSize={item.setting.xAxisTitleFontSize}
          xAxisTitleFontWeight={item.setting.xAxisTitleFontWeight}
          xAxisTitleText={item.setting.xAxisTitleText}

          // xaxis ticks
          showXaxisTicks={item.setting.showXaxisTicks}
          xAxisTicksColor={item.setting.xAxisTicksColor}
          xAxisTicksHeight={item.setting.xAxisTicksHeight}

          // xaxis border
          showXaxisBorder={item.setting.showXaxisBorder}
          xAxisBorderColor={item.setting.xAxisBorderColor}
          xAxisBorderHeight={item.setting.xAxisBorderHeight}

          // grid

          gridColor={item.setting.gridColor}
          gridColumnColor={item.setting.gridColumnColor}
          gridColumnOpacity={item.setting.gridColumnOpacity}
          gridPosition={item.setting.gridPosition}
          gridRowColor={item.setting.gridRowColor}
          gridRowOpacity={item.setting.gridRowOpacity}
          showGrid={item.setting.showGrid}
          showGridXaxis={item.setting.showGridXaxis}
          showGridYaxis={item.setting.showGridYaxis}
          gridLineDash={item.setting.gridLineDash}

          // dataLabels
          showDataLabels={item.setting.showDataLabels}
          dataLabelsOffsetY={item.setting.dataLabelsOffsetY}
          dataLabelsOffsetX={item.setting.dataLabelsOffsetX}
          dataLabelsFontSize={item.setting.dataLabelsFontSize}
          dataLabelsFontWeight={item.setting.dataLabelsFontWeight}
          dataLabelsColors={item.setting.dataLabelsColors}
          enableDataLabelsBackground={item.setting.enableDataLabelsBackground}
          dataLabelsBgBorderColor={item.setting.dataLabelsBgBorderColor}
          dataLabelsBgBorderRadius={item.setting.dataLabelsBgBorderRadius}
          dataLabelsBgBorderWidth={item.setting.dataLabelsBgBorderWidth}
          dataLabelsBgOpacity={item.setting.dataLabelsBgOpacity}
          dataLabelsBgForeColor={item.setting.dataLabelsBgForeColor}
          dataLabelsBgPadding={item.setting.dataLabelsBgPadding}
          dataLabelsFormatter={item.setting.dataLabelsFormatter}

          // Legend

          showLegend={item.setting.showLegend}
          legendPosition={item.setting.legendPosition}
          legendFontSize={item.setting.legendFontSize}
          legendFontWeight={item.setting.legendFontWeight}
          showLegendForSingleSeries={item.setting.showLegendForSingleSeries}


          // chart Option
          distributedColor={item.setting.distributedColor}
          shadeIntensity={item.setting.shadeIntensity}
          enableShades={item.setting.enableShades}
          useFillColorAsStroke={item.setting.useFillColorAsStroke}


        />
      </Card>

    )
  }

  if (item.type === 'ApexChartBubble') {

    return (

      <Card className={'h-100 px-75 py-75'}>
        <Chart.ApexChartBubble<Data>
          chartId={item.i}
          series={item.setting.series}
          categoryKey={(item.setting.categoryKey ?? '' as keyof Data)}
          columns={item.setting.columns ?? []}
          xAxisType={item.setting.xAxisType}
          showTooltip={item.setting.showTooltip}


          // theme
          title={item.setting.title}
          subtitle={item.setting.subtitle}
          colors={item.setting.colors}
          background={item.setting.backgroundColor}
          fontFamily={item.setting.fontFamily}
          theme={item.setting.theme}
          textColor={item.setting.textColor}

          // y-axis
          yAxis={item.setting.yAxis}

          // Y-Axis
          // xaxis label
          showXaxis={item.setting.showXaxis}
          xAxisPosition={item.setting.xAxisPosition}
          xAxisLabelColor={item.setting.xAxisLabelColor}
          xAxisLabelFontSize={item.setting.xAxisLabelFontSize}
          xAxisLabelFontWeight={item.setting.xAxisLabelFontWeight}
          xAxisLabelStrim={item.setting.xAxisLabelStrim}
          // xaxis title
          xAxisTitleColor={item.setting.xAxisTitleColor}
          xAxisTitleFontSize={item.setting.xAxisTitleFontSize}
          xAxisTitleFontWeight={item.setting.xAxisTitleFontWeight}
          xAxisTitleText={item.setting.xAxisTitleText}

          // xaxis ticks
          showXaxisTicks={item.setting.showXaxisTicks}
          xAxisTicksColor={item.setting.xAxisTicksColor}
          xAxisTicksHeight={item.setting.xAxisTicksHeight}

          // xaxis border
          showXaxisBorder={item.setting.showXaxisBorder}
          xAxisBorderColor={item.setting.xAxisBorderColor}
          xAxisBorderHeight={item.setting.xAxisBorderHeight}

          // grid

          gridColor={item.setting.gridColor}
          gridColumnColor={item.setting.gridColumnColor}
          gridColumnOpacity={item.setting.gridColumnOpacity}
          gridPosition={item.setting.gridPosition}
          gridRowColor={item.setting.gridRowColor}
          gridRowOpacity={item.setting.gridRowOpacity}
          showGrid={item.setting.showGrid}
          showGridXaxis={item.setting.showGridXaxis}
          showGridYaxis={item.setting.showGridYaxis}
          gridLineDash={item.setting.gridLineDash}

          // dataLabels
          showDataLabels={item.setting.showDataLabels}
          dataLabelsOffsetY={item.setting.dataLabelsOffsetY}
          dataLabelsOffsetX={item.setting.dataLabelsOffsetX}
          dataLabelsFontSize={item.setting.dataLabelsFontSize}
          dataLabelsFontWeight={item.setting.dataLabelsFontWeight}
          dataLabelsColors={item.setting.dataLabelsColors}
          enableDataLabelsBackground={item.setting.enableDataLabelsBackground}
          dataLabelsBgBorderColor={item.setting.dataLabelsBgBorderColor}
          dataLabelsBgBorderRadius={item.setting.dataLabelsBgBorderRadius}
          dataLabelsBgBorderWidth={item.setting.dataLabelsBgBorderWidth}
          dataLabelsBgOpacity={item.setting.dataLabelsBgOpacity}
          dataLabelsBgForeColor={item.setting.dataLabelsBgForeColor}
          dataLabelsBgPadding={item.setting.dataLabelsBgPadding}
          dataLabelsFormatter={item.setting.dataLabelsFormatter}

          // Legend

          showLegend={item.setting.showLegend}
          legendPosition={item.setting.legendPosition}
          legendFontSize={item.setting.legendFontSize}
          legendFontWeight={item.setting.legendFontWeight}
          showLegendForSingleSeries={item.setting.showLegendForSingleSeries}


          // chart Option
          distributedColor={item.setting.distributedColor}
          shadeIntensity={item.setting.shadeIntensity}
          enableShades={item.setting.enableShades}
          useFillColorAsStroke={item.setting.useFillColorAsStroke}


        />
      </Card>

    )
  }

  if (item.type === 'Table') {

    const cols = convertToColumns({ columns: item.setting.columns ?? [] })
    
    return (

      <Card className={'h-100 px-75 py-75 pe-2'}>
        <GridComponent
          theme={item.setting.theme}
          fullScreen={false}
          showToolbar={false}
          // @ts-ignore
          allowFiltering={false}
          allowSortering={false}
          summary={item.setting.summary !== false}
          format={{
            allowNegative: true,
            ...item.setting.tableFormatter,
            decimalScale: 2
            // dateFormat: 'DD/MM/YYYY',
            // thousandSeparator: '.',
            // decimalSeparator: ','
          }}

          height={(item.h * rowHeight) + ((item.h - 1) * 10) - 24}
          minHeight={(item.h * rowHeight) + ((item.h - 1) * 10) - 24}

          columns={cols}
          dataSource={item.setting.series ?? []}
          selectionSettings={{
            checkboxOnly: true,
            type: 'single'

          }}

          expandable={{
            expandIconColumnIndex: item.setting.expandIconColumnIndex ?? 0,
            defaultExpandAllRows: item.setting.defaultExpandAllRows ?? true
          }}

          wrapSettings={{
            wrapMode: !item.setting.wrapMode || item.setting.wrapMode === 'none' ? undefined : item.setting.wrapMode
          }}

          title={(item.setting.title || item.setting.subtitle) ? () => {
            return (
              <>
                <p className="m-0 fw-bold text-left">{item.setting.title}</p>

              </>
            )
          } : undefined}

          onRowHeaderStyles={{
            backgroundColor: item.setting?.headerRowStyle?.backgroundColor,
            color: item.setting?.headerRowStyle?.color,
            fontWeight: item.setting?.headerRowStyle?.fontWeight,
            fontSize: item.setting?.headerRowStyle?.fontSize,
            fontStyle: item.setting?.headerRowStyle?.fontStyle,
            textDecorationStyle: item.setting?.headerRowStyle?.textDecorationStyle,

            textDecorationLine: item.setting?.headerRowStyle?.textDecoration ? item.setting?.headerRowStyle?.textDecorationLine : 'none',

            textDecorationColor: item.setting?.headerRowStyle?.textDecorationColor
          }}

          onRowFooterStyles={{
            backgroundColor: item.setting?.footerRowStyle?.backgroundColor,
            color: item.setting?.footerRowStyle?.color,
            fontWeight: item.setting?.footerRowStyle?.fontWeight,
            fontSize: item.setting?.footerRowStyle?.fontSize,
            fontStyle: item.setting?.footerRowStyle?.fontStyle,
            textDecorationStyle: item.setting?.footerRowStyle?.textDecorationStyle,

            textDecorationLine: item.setting?.footerRowStyle?.textDecoration ? item.setting?.footerRowStyle?.textDecorationLine : 'none',

            textDecorationColor: item.setting?.footerRowStyle?.textDecorationColor
          }}


        />
      </Card>

    )
  }

  if (item.type === 'Custom') {

    <Card className={'h-100 p-2'}>
      <Chart.ApexChartCustom<Data>
        chartId={item.i}
        series={item.setting.series}
        options={item.setting.options}

      />

    </Card>

  }


  return (

    <Card className={'h-100 p-2'}>


    </Card>
  )

}