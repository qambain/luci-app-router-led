include \
	$(TOPDIR)/rules.mk

PKG_NAME:=luci-app-router-led
PKG_VERSION:=0.1.0
PKG_RELEASE:=1
PKG_LICENSE:=MIT
PKG_MAINTAINER:=At

LUCI_TITLE:=LuCI support for custom router LED states
LUCI_DEPENDS:=+luci-base +ping
LUCI_PKGARCH:=all

include ../../luci.mk

# call BuildPackage - OpenWrt buildroot signature
