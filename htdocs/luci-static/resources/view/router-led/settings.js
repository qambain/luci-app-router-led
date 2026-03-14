'use strict';
'require view';
'require form';
'require uci';

return view.extend({
	render: function() {
		var m, s, o;

		m = new form.Map('router-led', _('Router LED'), _('Custom RGB status LED control for Xiaomi AX9000.'));
		s = m.section(form.NamedSection, 'main', 'router-led');
		s.anonymous = true;

		o = s.option(form.Flag, 'enabled', _('Enable service'));
		o.rmempty = false;

		o = s.option(form.Value, 'ping_host', _('Ping host'));
		o.datatype = 'host';
		o.placeholder = '1.1.1.1';

		o = s.option(form.Value, 'interval', _('Check interval, seconds'));
		o.datatype = 'uinteger';
		o.placeholder = '5';

		o = s.option(form.Value, 'boot_delay', _('Boot delay, seconds'));
		o.datatype = 'uinteger';
		o.placeholder = '10';

		['internet_ok_color', 'internet_fail_color', 'idle_color'].forEach(function(opt) {
			var x = s.option(form.ListValue, opt, opt.replace(/_/g, ' '));
			['red', 'green', 'blue', 'yellow', 'purple', 'cyan', 'white'].forEach(function(color) {
				x.value(color);
			});
		});

		return m.render();
	}
});
