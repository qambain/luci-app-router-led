# luci-app-router-led

Custom RGB status LED control for Xiaomi AX9000 on OpenWrt.

## Features

- Controls top RGB LED
- Colors: red, green, blue, yellow, purple, cyan, white
- Boot animation
- Internet reachability check via ping
- LuCI settings page

## LED mapping for Xiaomi AX9000

- red: `red:`
- green: `green:`
- blue: `blue:_2`

## Install ideas

### Direct IPK install

```sh
opkg install https://github.com/<your-user>/luci-app-router-led/releases/download/v0.1.0/luci-app-router-led_0.1.0-1_all.ipk
```

### Feed-based install

Add your feed, then:

```sh
opkg update
opkg install luci-app-router-led
```

## Build

Place this package into a LuCI feed or OpenWrt buildroot and build it with the OpenWrt SDK/build system.
